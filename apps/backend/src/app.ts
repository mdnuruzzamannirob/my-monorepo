import { formatOrderId } from "@repo/utils";
import express from "express";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "Backend  is running",
  });
});

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "backend",
  });
});

app.get("/orders/demo", (_req, res) => {
  res.json({
    id: 123,
    orderNumber: formatOrderId(123),
  });
});

export default app;
