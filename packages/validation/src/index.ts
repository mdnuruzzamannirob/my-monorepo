import { z } from "zod";

export const OrderSchema = z.object({
  id: z.number().int().positive(),
  orderNumber: z.string().min(1),
});

export type Order = z.infer<typeof OrderSchema>;
