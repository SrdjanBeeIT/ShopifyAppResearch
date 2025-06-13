import { authenticate } from "../shopify.server";
import db from "../db.server";

export const action = async ({ request }) => {
  const { topic, shop, session, payload } = await authenticate.webhook(request);

  switch (topic) {
    case "APP_UNINSTALLED":
      if (session) {
        await db.session.deleteMany({ where: { shop } });
      }
      break;
    case "PRODUCTS_DELETE":
      // Handle product deletion here
      console.log(`Product deleted for shop: ${shop}`);
      break;
    case "PRODUCTS_UPDATE":
      // Handle product updates here
      console.log(`Products updated for shop: ${shop}`);
      break;
    case "ORDERS_CREATE":
        console.log(`✅ Novi order kreiran za shop: ${shop}`);

        try {
            // 1. Pokušaj slanja ka MockAPI
            const response = await fetch("https://6841acacd48516d1d35c783f.mockapi.io/api/v1/orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                    orderId: payload.name,
                    customer: payload.customer,
                    total: payload.current_subtotal_price,
                    metafield: "Some Random TEXT for MetaField...",
                    paymentStatus: payload.financial_status, // ako su uključeni
                    fulfillmentStatus: payload.fulfillment_status,
                }),
            });

            if (!response.ok) {
            throw new Error(`HTTP status ${response.status}`);
            }

            // 2. Ako je uspešno, upiši u SentOrder
            await db.sentOrder.create({
            data: {
                shopifyOrderId: BigInt(payload.id), // BIG INTEGER
                shop,
            },
            });

            console.log("✅ Order poslat i upisan u SentOrder");


            const allFailedOrders = await db.failedOrder.findMany({
            where: { shop },
                orderBy: { id: "desc" }, // najnoviji prvi
            });

            console.log(`📦 Ukupno NEuspešno poslatih porudžbina za shop "${shop}": ${allFailedOrders.length}`);
            allFailedOrders.forEach(order => {
                console.log(`➡️ Order [${order.id}]: ${order.shopifyOrderId}`);
            });


        } catch (err) {
            console.error("❌ Slanje na MockAPI nije uspelo:", err.message);

            // 3. Ako je neuspešno, upiši u FailedOrder (ili ažuriraj ako već postoji)
            await db.failedOrder.upsert({
            where: { shopifyOrderId: BigInt(payload.id) },
            update: {
                reason: err.message,
                payload,
                shop,
            },
            create: {
                shopifyOrderId: BigInt(payload.id), // BIG INTEGER
                reason: err.message,
                payload,
                shop,
            },
            });

            console.log("⚠️ Order sačuvan kao neuspešan");
        }

        break;
        
    default:
      throw new Response("Unhandled webhook topic", { status: 404 });
  }

  throw new Response();
};