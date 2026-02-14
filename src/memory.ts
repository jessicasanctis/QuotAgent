import { MemoryRecord, MemoryStats } from "./types";

const records: MemoryRecord[] = [];

export const addRecord = (record: MemoryRecord): void => {
  records.push(record);
};

export const updateRecord = (rfqId: string, update: Partial<MemoryRecord>): MemoryRecord | undefined => {
  const record = records.find((item) => item.rfqId === rfqId);
  if (!record) {
    return undefined;
  }
  Object.assign(record, update);
  return record;
};

export const getRecord = (rfqId: string): MemoryRecord | undefined =>
  records.find((item) => item.rfqId === rfqId);

export const getStats = (): MemoryStats => {
  const totalProcessed = records.length;
  const wins = records.filter((record) => record.status === "won").length;
  const losses = records.filter((record) => record.status === "lost").length;
  const winRate = totalProcessed === 0 ? 0 : Number(((wins / totalProcessed) * 100).toFixed(2));
  const avgMargin =
    totalProcessed === 0
      ? 0
      : Number(
          (
            records.reduce((sum, record) => sum + (record.finalMargin ?? 0), 0) / totalProcessed
          ).toFixed(2)
        );
  const avgRiskScore =
    totalProcessed === 0
      ? 0
      : Number((records.reduce((sum, record) => sum + record.risk.riskScore, 0) / totalProcessed).toFixed(2));

  return {
    totalProcessed,
    wins,
    losses,
    winRate,
    avgMargin,
    avgRiskScore,
  };
};
