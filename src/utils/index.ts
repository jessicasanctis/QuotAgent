export const normalizeText = (text: string): string =>
  text
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[^a-z0-9\s./-]/g, " ")
    .trim();

export const extractDates = (text: string): string[] => {
  const dateRegex =
    /\b(?:\d{4}-\d{2}-\d{2}|\d{1,2}\/\d{1,2}\/\d{2,4}|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\s+\d{1,2}(?:,\s*\d{4})?)\b/gi;
  const matches = text.match(dateRegex) ?? [];
  return Array.from(new Set(matches));
};

export const extractNumbers = (text: string): number[] => {
  const matches = text.match(/\b\d+(?:\.\d+)?\b/g) ?? [];
  return matches.map((value) => Number(value)).filter((value) => !Number.isNaN(value));
};

export const keywordMatch = (text: string, keywords: string[]): string[] => {
  const normalized = normalizeText(text);
  return keywords.filter((keyword) => normalized.includes(normalizeText(keyword)));
};
