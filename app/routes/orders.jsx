import { useLoaderData, Form } from "@remix-run/react";
import db from "../db.server";

export async function loader() {
  const failedOrders = await db.failedOrder.findMany();
  const sentOrders = await db.sentOrder.findMany();
  return { failedOrders, sentOrders };
}

export default function OrdersPage() {
  const { failedOrders, sentOrders } = useLoaderData();

  console.log(failedOrders);
  console.log(sentOrders);


//   return (
//     <div style={{ padding: 20 }}>
//       <h2>✅ Orders Sent to MockAPI</h2>
//       <ul>
//         {sentOrders.map((order) => (
//           <li key={order.id}>Order ID: {order.shopifyOrderId} | Shop: {order.shop}</li>
//         ))}
//       </ul>

//       <h2 style={{ marginTop: 40 }}>❌ Failed Orders (resend)</h2>
//       <ul>
//         {failedOrders.map((order) => (
//           <li key={order.id}>
//             Order ID: {order.shopifyOrderId} | Shop: {order.shop}{" "}
//             <Form method="post" action={`/orders/${order.shopifyOrderId}`}>
//               <button type="submit">🔁 Resend</button>
//             </Form>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
}
