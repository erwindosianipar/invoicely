import { ZodCreateInvoiceSchema } from "@/zod-schemas/invoice/create-invoice";

export type InvoiceStatusType = "pending" | "success" | "error" | "expired" | "refunded";
export type InvoiceTypeType = "local" | "server";

export interface Invoice {
  id: string;
  type: InvoiceTypeType;
  createdAt: Date;
  updatedAt: Date;
  status: InvoiceStatusType;
  paidAt: Date | null;
  invoiceFields: ZodCreateInvoiceSchema;
}

export type InvoiceImageType = "logo" | "signature";
