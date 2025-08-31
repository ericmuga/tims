// requestStore.js
// Collects only new invoice requests (transactionType = 0)

import fs from "fs";
import path from "path";

const storeFile = path.join(process.cwd(), "newInvoiceRequests.js");

// Keep unique requests in memory
let requests = [];

/**
 * Save a new invoice request payload
 * - Deduplicates by TraderSystemInvoiceNumber
 */
export function saveNewInvoice(payload) {
  if (payload.transactionType !== 0) return; // only new invoices

  const traderNo = payload.TraderSystemInvoiceNumber;
  if (!traderNo) return;

  // Deduplication
  const exists = requests.find(r => r.TraderSystemInvoiceNumber === traderNo);
  if (exists) return;

  requests.push(payload);

  const content =
    "// Auto-generated new invoice requests\n\n" +
    "export const newInvoiceRequests = " +
    JSON.stringify(requests, null, 2) +
    ";\n";

  fs.writeFileSync(storeFile, content, "utf-8");
}
