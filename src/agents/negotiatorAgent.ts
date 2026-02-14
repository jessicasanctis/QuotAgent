import { NegotiatorOutput, PredictiveOutput } from "../types";

export const negotiatorAgent = (
  predictive: PredictiveOutput,
  riskScore: number,
  action: "accept" | "reject" | "pushback"
): NegotiatorOutput => {
  if (action === "accept") {
    return {
      action,
      revisedWinPrice: predictive.winPrice,
      revisedSafePrice: predictive.safePrice,
      suggestedEmail: "Accepted. We will proceed with order confirmation.",
      tactics: ["Confirm scope", "Lock delivery schedule"],
    };
  }

  const discountRate = riskScore < 50 ? 0.05 : 0.02;
  const revisedWinPrice = Number((predictive.winPrice * (1 - discountRate)).toFixed(2));
  const revisedSafePrice = Number((predictive.safePrice * (1 - discountRate)).toFixed(2));

  if (action === "pushback") {
    return {
      action,
      revisedWinPrice,
      revisedSafePrice,
      suggestedEmail: "We can adjust pricing within a limited range and align on scope changes.",
      tactics: ["Offer tiered pricing", "Request scope clarification"],
    };
  }

  return {
    action,
    revisedWinPrice,
    revisedSafePrice,
    suggestedEmail: `Rejected. Applied ${discountRate * 100}% discount and updated proposal.`,
    tactics: ["Apply controlled discount", "Reconfirm decision drivers"],
  };
};
