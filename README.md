# RFQ Multi-Agent Prototype

Simple offline hackathon prototype of a multi-agent RFQ system (rule-based, deterministic outputs).

## Run

```bash
npm i
npm run dev
```

Open http://localhost:3000 to use the UI (PDF or DOCX upload).

### Demo Script

```bash
npm run demo
```

The demo script only prints usage hints. Use the curl example or UI for PDF/DOCX upload.

## Curl Examples

```bash
curl -X POST http://localhost:3000/rfq/process \
  -F "rfqFile=@./sample-rfq.pdf" \
  -F "clientName=Acme Facilities" \
  -F "industry=manufacturing"
```

### File Upload (PDF/DOCX)

Send multipart form data with a file field named rfqFile.

### Respond (accept/reject)

```bash
curl -X POST http://localhost:3000/rfq/respond \
  -H "Content-Type: application/json" \
  -d "{\"rfqId\":\"RFQ-EXAMPLE\",\"action\":\"reject\"}"
```

## Expected Response Shape

```json
{
  "response": {
    "rfqId": "string",
    "inputText": "string",
    "ingestion": {
      "rfqId": "string",
      "products": ["string"],
      "quantities": [0],
      "deadlines": ["string"],
      "paymentTerms": ["string"],
      "specs": ["string"],
      "normalizedText": "string"
    },
    "analytical": {
      "mandatory": ["string"],
      "optional": ["string"],
      "technicalSpecs": ["string"],
      "missingInfo": ["string"],
      "ambiguities": ["string"],
      "scopeSummary": "string"
    },
    "risk": {
      "riskScore": 0,
      "redFlags": ["string"],
      "explanation": ["string"]
    },
    "predictive": {
      "suggestedProducts": [
        { "id": "string", "name": "string", "cost": 0, "basePrice": 0, "riskAdjustedPrice": 0 }
      ],
      "winPrice": 0,
      "safePrice": 0
    },
    "client": {
      "proposalSummary": "string",
      "timeline": "string",
      "justification": ["string"]
    },
    "recommendation": {
      "bundles": ["string"],
      "accessories": ["string"],
      "alternatives": ["string"]
    },
    "processedAt": "string"
  },
  "memory": {
    "totalProcessed": 0,
    "wins": 0,
    "losses": 0,
    "winRate": 0,
    "avgMargin": 0,
    "avgRiskScore": 0
  }
}
```
