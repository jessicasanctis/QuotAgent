import catalogData from "../data/mockCatalog.json";
import { IngestionOutput, PredictiveOutput, RiskOutput, SuggestedProduct } from "../types";
import { normalizeText } from "../utils";

interface CatalogItem {
  id: string;
  name: string;
  cost: number;
  keywords: string[];
}

const catalog = catalogData as CatalogItem[];

export const predictiveAgent = (
  ingestion: IngestionOutput,
  risk: RiskOutput
): PredictiveOutput => {
  const normalized = normalizeText(ingestion.normalizedText);
  const matchedCatalog = catalog.filter((item) =>
    item.keywords.some((keyword) => normalized.includes(normalizeText(keyword)))
  );

  const fallback = catalog.slice(0, 3);
  const selection = matchedCatalog.length > 0 ? matchedCatalog : fallback;

  const suggestedProducts: SuggestedProduct[] = selection.map((product) => {
    const basePrice = Number((product.cost * 1.2).toFixed(2));
    const riskAdjustedPrice = Number((basePrice * (1 + risk.riskScore / 100)).toFixed(2));
    return {
      id: product.id,
      name: product.name,
      cost: product.cost,
      basePrice,
      riskAdjustedPrice,
    };
  });

  const winPrice = Number(
    suggestedProducts.reduce((sum, product) => sum + product.basePrice, 0).toFixed(2)
  );
  const safePrice = Number(
    suggestedProducts.reduce((sum, product) => sum + product.riskAdjustedPrice, 0).toFixed(2)
  );

  return {
    suggestedProducts,
    winPrice,
    safePrice,
  };
};
