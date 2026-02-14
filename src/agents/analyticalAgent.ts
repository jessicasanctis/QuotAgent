import { AnalyticalOutput, IngestionOutput } from "../types";
import { normalizeText } from "../utils";

const mandatoryKeywords = ["must", "shall", "required", "mandatory"];
const ambiguityKeywords = ["if possible", "preferred", "ideally", "approx", "tbd"];

export const analyticalAgent = (ingestion: IngestionOutput): AnalyticalOutput => {
  const sentences = ingestion.specs.map((spec) => spec.trim()).filter(Boolean);
  const mandatory: string[] = [];
  const optional: string[] = [];
  const ambiguities: string[] = [];
  const technicalSpecs: string[] = [];

  sentences.forEach((sentence) => {
    const normalized = normalizeText(sentence);
    const isMandatory = mandatoryKeywords.some((keyword) => normalized.includes(keyword));
    const isAmbiguous = ambiguityKeywords.some((keyword) => normalized.includes(keyword));

    if (isMandatory) {
      mandatory.push(sentence);
    } else {
      optional.push(sentence);
    }

    if (isAmbiguous) {
      ambiguities.push(sentence);
    }

    if (normalized.includes("spec") || normalized.includes("requirements")) {
      technicalSpecs.push(sentence);
    }
  });

  const missingInfo: string[] = [];
  if (ingestion.deadlines.length === 0) missingInfo.push("deadline");
  if (ingestion.quantities.length === 0) missingInfo.push("quantities");
  if (ingestion.paymentTerms.length === 0) missingInfo.push("payment terms");

  const scopeSummary = `Products: ${ingestion.products.join(", ") || "unspecified"}. ` +
    `Quantities: ${ingestion.quantities.join(", ") || "unspecified"}. ` +
    `Deadlines: ${ingestion.deadlines.join(", ") || "unspecified"}.`;

  return {
    mandatory,
    optional,
    technicalSpecs,
    missingInfo,
    ambiguities,
    scopeSummary,
  };
};
