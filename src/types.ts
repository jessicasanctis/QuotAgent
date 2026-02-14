export interface RfqInput {
  rfqText: string;
  clientName?: string;
  industry?: string;
}

export interface IngestionOutput {
  rfqId: string;
  products: string[];
  quantities: number[];
  deadlines: string[];
  paymentTerms: string[];
  specs: string[];
  normalizedText: string;
}

export interface AnalyticalOutput {
  mandatory: string[];
  optional: string[];
  technicalSpecs: string[];
  missingInfo: string[];
  ambiguities: string[];
  scopeSummary: string;
}

export interface RiskOutput {
  riskScore: number;
  redFlags: string[];
  explanation: string[];
}

export interface SuggestedProduct {
  id: string;
  name: string;
  cost: number;
  basePrice: number;
  riskAdjustedPrice: number;
}

export interface PredictiveOutput {
  suggestedProducts: SuggestedProduct[];
  winPrice: number;
  safePrice: number;
}

export interface RecommendationOutput {
  bundles: string[];
  accessories: string[];
  alternatives: string[];
}

export interface ClientOutput {
  proposalSummary: string;
  timeline: string;
  justification: string[];
}

export interface NegotiatorOutput {
  action: "accept" | "reject" | "pushback";
  revisedWinPrice: number;
  revisedSafePrice: number;
  suggestedEmail: string;
  tactics: string[];
}

export interface TransactionOutput {
  status: "confirmed" | "rejected";
  confirmationId?: string;
  crmUpdate: string;
  marginOutcome: number;
}

export interface MemoryStats {
  totalProcessed: number;
  wins: number;
  losses: number;
  winRate: number;
  avgMargin: number;
  avgRiskScore: number;
}

export interface MemoryRecord {
  rfqId: string;
  inputText: string;
  ingestion: IngestionOutput;
  analytical: AnalyticalOutput;
  risk: RiskOutput;
  predictive: PredictiveOutput;
  recommendation: RecommendationOutput;
  client: ClientOutput;
  status: "pending" | "won" | "lost";
  finalMargin?: number;
  riskAccuracy?: number;
  createdAt: string;
  updatedAt?: string;
}
