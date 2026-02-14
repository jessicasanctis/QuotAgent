import express from "express";
import path from "path";
import multer from "multer";
import pdfParse from "pdf-parse";
import mammoth from "mammoth";
import { analyticalAgent } from "./agents/analyticalAgent";
import { clientAgent } from "./agents/clientAgent";
import { ingestionAgent } from "./agents/ingestionAgent";
import { negotiatorAgent } from "./agents/negotiatorAgent";
import { predictiveAgent } from "./agents/predictiveAgent";
import { recommendationAgent } from "./agents/recommendationAgent";
import { riskAgent } from "./agents/riskAgent";
import { transactionAgent } from "./agents/transactionAgent";
import { addRecord, getRecord, getStats, updateRecord } from "./memory";
import { RfqInput } from "./types";

const app = express();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const publicDir = path.join(process.cwd(), "src", "public");

app.use(express.json({ limit: "1mb" }));
app.use(express.static(publicDir));

app.get("/", (_req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

const extractFileText = async (file?: Express.Multer.File): Promise<string> => {
  if (!file) return "";

  const lowerName = file.originalname.toLowerCase();
  if (file.mimetype === "application/pdf" || lowerName.endsWith(".pdf")) {
    const parsed = await pdfParse(file.buffer);
    return parsed.text;
  }

  if (
    file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    lowerName.endsWith(".docx")
  ) {
    const result = await mammoth.extractRawText({ buffer: file.buffer });
    return result.value;
  }

  throw new Error("Unsupported file type");
};

app.post("/rfq/process", upload.single("rfqFile"), async (req, res) => {
  const body = req.body as Partial<RfqInput>;

  try {
    const fileText = await extractFileText(req.file);

    if (!fileText) {
      return res.status(400).json({ error: "PDF or DOCX file is required." });
    }

    const rfqId = `RFQ-${Date.now().toString(36)}-${Math.floor(Math.random() * 1000)}`;
    const ingestion = ingestionAgent(fileText, rfqId);
    const analytical = analyticalAgent(ingestion);
    const risk = riskAgent(fileText);
    const predictive = predictiveAgent(ingestion, risk);
    const recommendation = recommendationAgent(ingestion);
    const client = clientAgent(ingestion, analytical, risk, predictive);

    addRecord({
      rfqId,
      inputText: fileText,
      ingestion,
      analytical,
      risk,
      predictive,
      recommendation,
      client,
      status: "pending",
      createdAt: new Date().toISOString(),
    });

    const response = {
      rfqId,
      inputText: fileText,
      ingestion,
      analytical,
      risk,
      predictive,
      recommendation,
      client,
      processedAt: new Date().toISOString(),
    };

    return res.json({
      response,
      memory: getStats(),
    });
  } catch (error) {
    return res.status(400).json({ error: "Failed to extract text from file." });
  }
});

app.post("/rfq/respond", (req, res) => {
  const { rfqId, action } = req.body as {
    rfqId?: string;
    action?: "accept" | "reject" | "pushback";
  };

  if (!rfqId || (action !== "accept" && action !== "reject" && action !== "pushback")) {
    return res
      .status(400)
      .json({ error: "rfqId and action (accept|reject|pushback) are required." });
  }

  const record = getRecord(rfqId);
  if (!record) {
    return res.status(404).json({ error: "RFQ not found." });
  }

  const negotiator = negotiatorAgent(record.predictive, record.risk.riskScore, action);

  if (action === "accept") {
    const marginOutcome = Number(
      (negotiator.revisedWinPrice - record.predictive.winPrice * 0.7).toFixed(2)
    );
    const transaction = transactionAgent(rfqId, marginOutcome);
    updateRecord(rfqId, {
      status: "won",
      finalMargin: marginOutcome,
      riskAccuracy: Number((100 - Math.abs(record.risk.riskScore - 55)).toFixed(2)),
      updatedAt: new Date().toISOString(),
    });

    return res.json({
      response: {
        rfqId,
        action,
        negotiator,
        transaction,
        updatedAt: new Date().toISOString(),
      },
      memory: getStats(),
    });
  }

  const revisedPredictive = {
    ...record.predictive,
    winPrice: negotiator.revisedWinPrice,
    safePrice: negotiator.revisedSafePrice,
  };
  const revisedClient = clientAgent(record.ingestion, record.analytical, record.risk, revisedPredictive);

  updateRecord(rfqId, {
    predictive: revisedPredictive,
    client: revisedClient,
    status: "lost",
    finalMargin: Number((revisedPredictive.winPrice * 0.2).toFixed(2)),
    riskAccuracy: Number((100 - Math.abs(record.risk.riskScore - 65)).toFixed(2)),
    updatedAt: new Date().toISOString(),
  });

  return res.json({
    response: {
      rfqId,
      action,
      negotiator,
      updatedAt: new Date().toISOString(),
      revisedProposal: revisedClient,
    },
    memory: getStats(),
  });
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => {
  console.log(`RFQ prototype listening on port ${port}`);
});
