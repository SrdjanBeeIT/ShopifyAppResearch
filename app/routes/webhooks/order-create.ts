import type { ActionFunction } from "@remix-run/node";

export const action: ActionFunction = async ({ request }) => {
  const body = await request.text();

  console.log("Webhook ORDERS_CREATE primljen:", body);

  // Parsiraj order podatke
  const order = JSON.parse(body);

  // Sastavi payload za MockAPI (isto kao u tvom webhook callback-u)
  const payload = {
    createdAt: order.created_at,
    orderId: order.id.toString(),
    customer: `${order.customer?.first_name ?? ""} ${order.customer?.last_name ?? ""}`,
    total: parseFloat(order.total_price),
    paymentStatus: order.financial_status,
    fulfillmentStatus: order.fulfillment_status,
  };

  // Pošalji podatke na MockAPI
  try {
    const response = await fetch("https://6841acacd48516d1d35c783f.mockapi.io/api/v1/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    console.log("✅ Order poslat na MockAPI:", data);
  } catch (error) {
    console.error("❌ Greška pri slanju na MockAPI:", error);
  }

  return new Response("Webhook received", { status: 200 });
};
