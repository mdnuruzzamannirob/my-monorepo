import { capitalize } from "@repo/utils";

export default function HomePage() {
  return (
    <main>
      <h1>Customer Frontend</h1>
      <p>Next.js workspace is running.</p>

      <p>Capitalize Example: {capitalize("hello world")}</p>
    </main>
  );
}
