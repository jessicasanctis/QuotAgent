import { IngestionOutput } from "../types";
import { extractDates, extractNumbers, normalizeText } from "../utils";

export const ingestionAgent = (rfqText: string, rfqId: string): IngestionOutput => {
	const normalizedText = normalizeText(rfqText);
	const quantities = extractNumbers(rfqText).filter((value) => value > 0);
	const deadlines = extractDates(rfqText);

	const paymentTerms = Array.from(
		new Set(
			rfqText.match(/\b(net\s*\d+|payment\s*terms|prepay|cod|milestone)\b/gi) ?? []
		)
	).map((term) => term.trim());

	const products = Array.from(
		new Set(
			(rfqText.match(/\b(sensor|gateway|analytics|enclosure|battery|license|kit|platform)\b/gi) ?? [])
				.map((match) => match.toLowerCase())
		)
	);

	const specs = rfqText
		.split(/\n|\.|;|\?/)
		.map((segment) => segment.trim())
		.filter((segment) => segment.length > 0 && segment.length <= 180);

	const relativeDeadlineMatch = rfqText.match(/\bwithin\s+(\d+)\s+(days?|weeks?|months?)\b/i);
	if (deadlines.length === 0 && relativeDeadlineMatch) {
		deadlines.push(relativeDeadlineMatch[0]);
	}

	if (products.length === 0) {
		const highlightLines = specs.filter((line) =>
			/\b(scope|supply|provide|include|deliverables?)\b/i.test(line)
		);
		const fallback = (highlightLines.length ? highlightLines : specs).slice(0, 3);
		fallback.forEach((line) => {
			const words = line.split(/\s+/).slice(0, 6).join(" ");
			if (words) products.push(words.toLowerCase());
		});
	}

	return {
		rfqId,
		products,
		quantities,
		deadlines,
		paymentTerms,
		specs,
		normalizedText,
	};
};
