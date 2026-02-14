import catalogData from "../data/mockCatalog.json";
import { IngestionOutput, RecommendationOutput } from "../types";
import { normalizeText } from "../utils";

interface CatalogItem {
	id: string;
	name: string;
	keywords: string[];
	accessories: string[];
	alternatives: string[];
	bundles: string[];
}

const catalog = catalogData as CatalogItem[];

export const recommendationAgent = (ingestion: IngestionOutput): RecommendationOutput => {
	const normalized = normalizeText(ingestion.normalizedText);
	const bundles = new Set<string>();
	const accessories = new Set<string>();
	const alternatives = new Set<string>();

	catalog.forEach((item) => {
		if (item.keywords.some((keyword) => normalized.includes(normalizeText(keyword)))) {
			item.bundles.forEach((bundle) => bundles.add(bundle));
			item.accessories.forEach((accessory) => accessories.add(accessory));
			item.alternatives.forEach((alt) => alternatives.add(alt));
		}
	});

	return {
		bundles: Array.from(bundles),
		accessories: Array.from(accessories),
		alternatives: Array.from(alternatives),
	};
};
