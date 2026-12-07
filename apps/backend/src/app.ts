import cors from "cors";
import express from "express";

import { env } from "./config/env.js";

import { formatOrderId } from "@repo/utils";
import { OrderSchema } from "@repo/validation";

const app = express();

app.use(
  cors({
    origin: env.DASHBOARD_ORIGIN,
  }),
);
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "Backend is running",
  });
});

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "backend",
  });
});

app.get("/orders/demo", (_req, res) => {
  const order = OrderSchema.parse({
    id: 123,
    orderNumber: formatOrderId(123),
  });

  res.json(order);
});

export default app;
