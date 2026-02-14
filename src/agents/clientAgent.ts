import { AnalyticalOutput, ClientOutput, IngestionOutput, PredictiveOutput, RiskOutput } from "../types";

export const clientAgent = (
  ingestion: IngestionOutput,
  analytical: AnalyticalOutput,
  risk: RiskOutput,
  predictive: PredictiveOutput
): ClientOutput => {
  const timeline = ingestion.deadlines.join(", ") || "TBD";
  const justification = [
    `Risk score: ${risk.riskScore}`,
    `Key red flags: ${risk.redFlags.join("; ") || "none"}`,
    analytical.missingInfo.length ? `Missing info: ${analytical.missingInfo.join(", ")}` : "All key inputs captured.",
  ];

  const proposalSummary = [
    `Scope: ${analytical.scopeSummary}`,
    `Pricing: win ${predictive.winPrice} / safe ${predictive.safePrice}`,
    `Timeline: ${timeline}`,
    `Notes: ${analytical.ambiguities.join("; ") || "no ambiguities detected"}`,
  ].join("\n");

  return {
    proposalSummary,
    timeline,
    justification,
  };
};
