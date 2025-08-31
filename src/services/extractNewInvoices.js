// extractNewInvoices.js
import fs from "fs";
import path from "path";

// input log file (pass as CLI arg or hardcode)
const logFile = process.argv[2] || "../tims/logs/app.log";
const outFile = "newInvoiceRequests.js";

const logText = fs.readFileSync(path.resolve(logFile), "utf-8");

// crude regex to capture JSON payloads
const payloadPattern = /payload:\s*({[^}]+?transactionType":0[^}]+})/gs;

const matches = logText.matchAll(payloadPattern);
const invoices = [];

for (const m of matches) {
  try {
    const payload = JSON.parse(m[1]);
    const key = payload.TraderSystemInvoiceNumber;
    if (!invoices.find(p => p.TraderSystemInvoiceNumber === key)) {
      invoices.push(payload);
    }
  } catch (err) {
    console.error("Skip malformed:", err.message);
  }
}

// write clean JS file
fs.writeFileSync(
  outFile,
  `// Auto-extracted new invoice requests\n\nexport const newInvoiceRequests = ${JSON.stringify(invoices, null, 2)};\n`
);

console.log(`✅ Extracted ${invoices.length} unique newInvoiceRequests into ${outFile}`);
