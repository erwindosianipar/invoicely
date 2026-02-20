import { ZodCreateInvoiceSchema } from "@/zod-schemas/invoice/create-invoice";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "@/constants/issues";
import { updateInvoice } from "../indexdb-queries/invoice";
import { asyncTryCatch } from "../neverthrow/tryCatch";
import { toast } from "sonner";

export const editInvoice = async (invoice: ZodCreateInvoiceSchema, id: string) => {
  const { success } = await asyncTryCatch(updateInvoice(id, invoice));

  if (!success) {
    toast.error(ERROR_MESSAGES.INDEXDB_ERROR, {
      description: ERROR_MESSAGES.FAILED_TO_EDIT_INVOICE,
    });
  } else {
    toast.success(SUCCESS_MESSAGES.INVOICE_EDITED, {
      description: SUCCESS_MESSAGES.INVOICE_EDITED_DESCRIPTION,
    });
  }
};
