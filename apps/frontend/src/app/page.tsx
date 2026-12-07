import { OrderSchema } from "@repo/validation";
import { connection } from "next/server";

export default async function HomePage() {
  await connection();

  const apiUrl = process.env.API_BASE_URL;

  if (!apiUrl) {
    throw new Error("API_BASE_URL is missing");
  }

  const response = await fetch(`${apiUrl}/orders/demo`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch order");
  }

  const data: unknown = await response.json();

  const order = OrderSchema.parse(data);

  return (
    <main>
      <h1>{process.env.NEXT_PUBLIC_APP_NAME}</h1>

      <h2>Recent Order</h2>

      <p>Order ID: {order.id}</p>
      <p>Order Number: {order.orderNumber}</p>
    </main>
  );
}
