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

        // const rawBody = await request.text();
        // const order = JSON.parse(rawBody);

        // // ----------------

        // console.log(`${'shop : '+shop}`);
        // console.log(`${'topic : '+topic}`);
        // console.log(`${'payload : '}`);
        // console.log(payload);
        // console.log(`${'request : '}`);
        // console.log(request);

        // 👇 Primer slanja na tvoj MockAPI
        try {
            const mockApiResponse = await fetch("https://6841acacd48516d1d35c783f.mockapi.io/api/v1/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },

            // "orderId": "orderId 21",
            // "customer": "customer 21",
            // "total": 21,
            // "paymentStatus": "paymentStatus 21",
            // "fulfillmentStatus": "fulfillmentStatus 21"


            body: JSON.stringify({
                    orderId: payload.name,
                    customer: payload.customer,
                    total: payload.current_subtotal_price,
                    // line_items: payload.line_items,
                    paymentStatus: payload.financial_status, // ako su uključeni
                    fulfillmentStatus: payload.fulfillment_status,
                }),
            });

            if (!mockApiResponse.ok) {
                throw new Error(`MockAPI HTTP ${mockApiResponse.status}`);
            }

            const result = await mockApiResponse.json();
            console.log("✅ Order uspešno poslat na MockAPI:", result);
        } catch (err) {
            console.error("❌ Greška pri slanju ordera na MockAPI:", err.message);
            // (opciono) zapamti ga za retry u bazi
        }

        break;

    default:
      throw new Response("Unhandled webhook topic", { status: 404 });
  }

  throw new Response();
};