import { TransactionOutput } from "../types";

export const transactionAgent = (rfqId: string, marginOutcome: number): TransactionOutput => {
  return {
    status: "confirmed",
    confirmationId: `CONF-${rfqId}`,
    crmUpdate: "CRM updated with order confirmation and margin details.",
    marginOutcome,
  };
};
