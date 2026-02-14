import catalogData from "../data/mockCatalog.json";
import { RiskOutput } from "../types";
import { extractDates, normalizeText } from "../utils";

interface CatalogItem {
  id: string;
  name: string;
  cost: number;
  baseMargin: number;
  keywords: string[];
}

const catalog = catalogData as CatalogItem[];

const parseDate = (value: string): Date | null => {
  const parsed = Date.parse(value);
  if (!Number.isNaN(parsed)) return new Date(parsed);

  const slashMatch = value.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
  if (slashMatch) {
    const month = Number(slashMatch[1]);
    const day = Number(slashMatch[2]);
    const year = Number(slashMatch[3].length === 2 ? `20${slashMatch[3]}` : slashMatch[3]);
    return new Date(year, month - 1, day);
  }

  return null;
};

export const riskAgent = (rfqText: string): RiskOutput => {
  const normalized = normalizeText(rfqText);
  let riskScore = 0;
  const redFlags: string[] = [];
  const explanation: string[] = [];

  const dates = extractDates(rfqText);
  const now = new Date();
  const soonDeadline = dates
    .map((value) => parseDate(value))
    .filter((value): value is Date => Boolean(value))
    .some((date) => (date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24) < 14);

  if (soonDeadline) {
    riskScore += 30;
    redFlags.push("Deadline within 14 days");
    explanation.push("Tight delivery timeline increases execution risk.");
  }

  if (normalized.includes("net 90")) {
    riskScore += 15;
    redFlags.push("Payment terms Net 90");
    explanation.push("Extended payment terms reduce cash-flow flexibility.");
  }

  if (normalized.includes("penalty") || normalized.includes("liquidated damages")) {
    riskScore += 25;
    redFlags.push("Penalty or liquidated damages terms");
    explanation.push("Penalty clauses increase financial exposure.");
  }

  const lowMarginPattern =
    normalized.includes("lowest price") ||
    normalized.includes("budget") ||
    normalized.includes("no margin") ||
    normalized.includes("cost only");

  if (lowMarginPattern) {
    riskScore += 10;
    redFlags.push("Low-margin pricing pressure");
    explanation.push("Language indicates potential margin compression.");
  }

  const matchesLowMarginCatalog = catalog.some((item) =>
    item.baseMargin < 0.2 && item.keywords.some((keyword) => normalized.includes(keyword))
  );
  if (matchesLowMarginCatalog) {
    riskScore += 10;
    redFlags.push("Low-margin catalog items detected");
    explanation.push("Matched items with thin base margins.");
  }

  riskScore = Math.min(100, riskScore);

  return {
    riskScore,
    redFlags,
    explanation,
  };
};
