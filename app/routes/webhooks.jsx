import { authenticate } from "../shopify.server";
import db from "../db.server";

export const action = async ({ request }) => {
  const { topic, shop, session } = await authenticate.webhook(request);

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
      // Handle new orders here
      console.log(`New order created for shop: ${shop}`);
      break;
    default:
      throw new Response("Unhandled webhook topic", { status: 404 });
  }

  throw new Response();
};