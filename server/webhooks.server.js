import { DeliveryMethod } from "@shopify/shopify-api";

export const orderCreateWebhook = {
  path: "/webhooks/orders-create",
  topic: "ORDERS_CREATE",
  deliveryMethod: DeliveryMethod.Http,
  callback: async (_topic, shop, body) => {

    console.log("Webhook ORDERS_CREATE primljen:", body);
    
    const order = JSON.parse(body);

    console.log(order);

    const mockApiUrl = "https://6841acacd48516d1d35c783f.mockapi.io/api/v1/orders"; // 👈 zameni ovim

    const payload = {
      createdAt: order.created_at,
      orderId: order.id.toString(),
      customer: `${order.customer?.first_name ?? ""} ${order.customer?.last_name ?? ""}`,
      total: parseFloat(order.total_price),
      paymentStatus: order.financial_status,
      fulfillmentStatus: order.fulfillment_status
    };

    try {
      const response = await fetch(mockApiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      console.log("✅ Order poslat na MockAPI:", data);
    } catch (error) {
      console.error("❌ Greška pri slanju na MockAPI:", error);
    }
  }
};
