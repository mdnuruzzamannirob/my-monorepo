import { formatOrderId } from "@repo/utils";

export default function App() {
  return (
    <main>
      <h1>Admin Dashboard</h1>

      <p>React + Vite workspace is running.</p>

      <h2>Recent Order</h2>

      <p>Order Number: {formatOrderId(123)}</p>
    </main>
  );
}
