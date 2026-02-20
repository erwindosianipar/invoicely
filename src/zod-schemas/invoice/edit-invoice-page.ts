import { z } from "zod";

export const EditInvoicePageSchema = z.object({
  type: z.enum(["local", "server"]),
  id: z.string().uuid(),
});
