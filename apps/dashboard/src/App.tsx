import { useEffect, useState } from "react";

import { OrderSchema, type Order } from "@repo/validation";

export default function App() {
  const [order, setOrder] = useState<Order | null>(null);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchOrder() {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/orders/demo`,
          {
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch order");
        }

        const data: unknown = await response.json();

        const validatedOrder = OrderSchema.parse(data);

        setOrder(validatedOrder);
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error ? error.message : "Something went wrong",
          );
        }
      }
    }

    void fetchOrder();

    return () => controller.abort();
  }, []);

  return (
    <main>
      <h1>{import.meta.env.VITE_APP_NAME}</h1>

      {error && <p>{error}</p>}

      {!order && !error && <p>Loading...</p>}

      {order && (
        <section>
          <h2>Recent Order</h2>
          <p>Order ID: {order.id}</p>
          <p>Order Number: {order.orderNumber}</p>
        </section>
      )}
    </main>
  );
}
