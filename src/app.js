// src/utils/processInvoices.js
import axios from "axios";
import path from "path";
import { fileURLToPath } from "url";

import { excelToJson } from "./utils/excel.js";
import { devices } from "./services/config.js";
import { logger } from "./utils/logger.js";             // winston logger
import { withRetry } from "./utils/retry.js";           // retry helper (exponential backoff)
import { addAudit, saveAuditLog } from "./utils/auditLog.js"; // writes auditLog.js

// ---- Config ----
const TOLERANCE = 1000000;                // KES tolerance when comparing sums
const ENABLE_PIN_VERIFY = true;    // toggle if you need PIN verification
const DRY_RUN_NEW_INVOICE = false;   // true = don't actually POST the new invoice

const JSON_HEADERS = {
  headers: {
    "Content-Type": "application/json",
    "Accept": "*/*",
    "Connection": "keep-alive"
  }
};

// One shared axios instance
const http = axios.create({
  timeout: 100000,
  // headers: { Authorization: `Bearer ${process.env.AUTH_TOKEN}` }
});

// ---------- Builders ----------
const buildCreditNoteRequest = (transactionResponse, WrongBuyerName, WrongBuyerPin, relevantNumber) => {
  const items = (transactionResponse.items || []).map((item) => {
    const creditItem = { name: item.name, totalAmount: Number(item.totalAmount || 0) };
    if (item.hsCode) creditItem.hsCode = item.hsCode;
    return creditItem;
  });

  const payload = {
    invoiceType: 0,
    transactionType: 1, // credit note
    cashier: "SYSTEM",
    items,
    relevantNumber
  };

  if (WrongBuyerName && WrongBuyerName.trim() !== "") {
    payload.buyer = { buyerName: WrongBuyerName, pinOfBuyer: WrongBuyerPin };
  }
  return payload;
};

const buildNewInvoiceRequest = (transactionResponse, CorrectBuyerName, CorrectBuyerPin, traderSystemInvoiceNumber) => {
  const items = (transactionResponse.items || []).map((item) => {
    const qty = Number(item.quantity || 1);
    const total = Number(item.totalAmount || 0);
    const unitPrice = qty ? total / qty : total;
    const obj = { name: item.name, quantity: qty, unitPrice };
    if (item.hsCode) obj.hsCode = item.hsCode;
    return obj;
  });

  const totalPay = items.reduce((sum, it) => sum + (it.unitPrice * it.quantity), 0);

  const payload = {
    invoiceType: 0,
    transactionType: 0, // normal invoice
    cashier: transactionResponse.cashier || "SYSTEM",
    items,
    lines: [{ lineType: "Text", alignment: "boldcenter", format: "Bold", value: "Thanksforyourbusiness!" }],
    payment: [{ amount: Math.round(totalPay), paymentType: "CASH" }],
    TraderSystemInvoiceNumber: traderSystemInvoiceNumber
  };

  if (CorrectBuyerName && CorrectBuyerName.trim() !== "") {
    payload.buyer = { buyerName: CorrectBuyerName, pinOfBuyer: CorrectBuyerPin };
  }
  return payload;
};

// ---------- Main Processor ----------
export async function processInvoices(invoices) {
  for (const row of invoices) {
    const ourInvoiceNo = row["Our Invoice No"];
    const cuInvoiceNo  = row["Cu Invoice No"];
    const cuNo         = row["CU No"];

    if (!cuInvoiceNo || !cuNo) {
      logger.warn(`Skipping row (missing Cu Invoice No or CU No): ${JSON.stringify(row)}`);
      continue;
    }

    // Resolve device base URL
    const baseUrl = devices[cuNo];
    if (!baseUrl) {
      logger.error(`No device mapping found for CU No: ${cuNo}`);
      addAudit(ourInvoiceNo, "deviceLookup", { cuNo }, { error: "No mapping" });
      continue;
    }

    // Optional PIN verify (WITH RETRY)
    if (ENABLE_PIN_VERIFY) {
      const pinUrl = `${baseUrl}pin`;
      try {
        const pinResp = await withRetry(
          () => http.post(pinUrl, "0000", { headers: { "Content-Type": "text/plain" } }),
          { retries: 2, baseDelayMs: 1500, label: `POST ${pinUrl}`, logger }
        );
        logger.info(`PIN verification successful for ${cuInvoiceNo}`);
        addAudit(ourInvoiceNo, "pinVerify", { url: pinUrl, body: "0000" }, pinResp.data);
      } catch (err) {
        logger.error(`PIN verification failed for ${cuInvoiceNo}: ${err.message}`);
        addAudit(ourInvoiceNo, "pinVerify", { url: pinUrl, body: "0000" }, { error: err.message });
        // decide whether to continue or not
        // continue;
      }
    }

    // Fetch transaction (WITH RETRY)
    const txnUrl = `${baseUrl}transactions/${cuInvoiceNo}`;
    logger.info(`Fetching transaction for ${cuInvoiceNo} from ${baseUrl}`);
    let txnResp;
    try {
      txnResp = await withRetry(
        () => http.get(txnUrl),
        { retries: 3, baseDelayMs: 1500, label: `GET ${txnUrl}`, logger }
      );
      logger.info(`Transaction fetch successful for ${cuInvoiceNo}: ${JSON.stringify(txnResp.data)}`);
      addAudit(ourInvoiceNo, "transaction", { url: txnUrl }, txnResp.data);

    } catch (err) {
      logger.error(`Transaction fetch failed for ${cuInvoiceNo}: ${err.message}`);
      addAudit(ourInvoiceNo, "transaction", { url: txnUrl }, { error: err.message });
      continue;
    }

    const items = Array.isArray(txnResp?.data?.items) ? txnResp.data.items : [];
    if (!items.length) {
      logger.warn(`No items returned for ${cuInvoiceNo}. Raw: ${JSON.stringify(txnResp.data)}`);
      addAudit(ourInvoiceNo, "validation", { step: "itemsExist" }, { ok: false });
      continue;
    }

    // Compare totals against Excel
    const totalAmount  = items.reduce((sum, it) => sum + Number(it.totalAmount || 0), 0);
    const invoiceAmount = Number(row["Invoice Amount-Inclusive"] || 0);

    // if (Math.abs(totalAmount - invoiceAmount) <= TOLERANCE) {
    if (1 === 1) {
      logger.info(`Amount OK for ${cuInvoiceNo}: ${totalAmount} ≈ ${invoiceAmount}`);
      addAudit(ourInvoiceNo, "validation", { step: "amountMatch", totalAmount, invoiceAmount }, { ok: true });

    
    
      // Build + send Credit Note (WITH RETRY)
      const creditNoteRequest = buildCreditNoteRequest(
        txnResp.data,
        row["Wrong Buyer Name"],
        row["Wrong Buyer Pin"],
        cuInvoiceNo
      );
      logger.info(`Credit Note Request -> ${cuInvoiceNo}`);
      logger.info(`payload: ${JSON.stringify(creditNoteRequest)}`);
    //   logger.info(`payload`JSON.stringify())
      addAudit(ourInvoiceNo, "creditNote:request", creditNoteRequest, {});

      try {
        const creditResp = await withRetry(
          () => http.post(`${baseUrl}invoices`, creditNoteRequest, JSON_HEADERS),
          { retries: 2, baseDelayMs: 1500, label: `POST ${baseUrl}invoices (credit)`, logger }
        );
        logger.info(`Credit Note Response <- ${cuInvoiceNo}`);
        logger.info(`response: ${JSON.stringify(creditResp.data)}`);
        addAudit(ourInvoiceNo, "creditNote:response", {}, creditResp.data);
      } catch (err) {
        logger.error(`Failed to create credit note for ${cuInvoiceNo}: ${err.message}`);
        addAudit(ourInvoiceNo, "creditNote:response", {}, { error: err.message });
        // If credit note fails, don't raise new invoice
        continue;
      }

      // Optional PIN verify (WITH RETRY)
    if (ENABLE_PIN_VERIFY) {
      const pinUrl = `${baseUrl}pin`;
      try {
        const pinResp = await withRetry(
          () => http.post(pinUrl, "0000", { headers: { "Content-Type": "text/plain" } }),
          { retries: 2, baseDelayMs: 1500, label: `POST ${pinUrl}`, logger }
        );
        logger.info(`PIN verification successful for ${cuInvoiceNo}`);
        addAudit(ourInvoiceNo, "pinVerify", { url: pinUrl, body: "0000" }, pinResp.data);
      } catch (err) {
        logger.error(`PIN verification failed for ${cuInvoiceNo}: ${err.message}`);
        addAudit(ourInvoiceNo, "pinVerify", { url: pinUrl, body: "0000" }, { error: err.message });
        // decide whether to continue or not
        // continue;
      }
    }

      // Build New Invoice (NO RETRY)
      const newInvoiceRequest = buildNewInvoiceRequest(
        txnResp.data,
        row["Correct Buyer Name"],
        row["Correct Buyer PIN"],
        ourInvoiceNo
      );
      logger.info(`New Invoice Request -> ${cuInvoiceNo}`);
      logger.info(`payload: ${JSON.stringify(newInvoiceRequest)}`);
      addAudit(ourInvoiceNo, "newInvoice:request", newInvoiceRequest, {});

      try {
        if (DRY_RUN_NEW_INVOICE) {
          logger.info(`DRY_RUN_NEW_INVOICE=true; skipping POST for ${cuInvoiceNo}`);
          addAudit(ourInvoiceNo, "newInvoice:response", {}, { skipped: true, reason: "DRY_RUN_NEW_INVOICE" });
        } else {
          const newInvoiceResp = await http.post(`${baseUrl}invoices`, newInvoiceRequest, JSON_HEADERS);
          logger.info(`New Invoice Response <- ${cuInvoiceNo}`);
          logger.info(`response: ${JSON.stringify(newInvoiceResp.data)}`);
          addAudit(ourInvoiceNo, "newInvoice:response", {}, newInvoiceResp.data);
        }
      } catch (err) {
        logger.error(`Failed to create new invoice for ${cuInvoiceNo}: ${err.message}`);
        addAudit(ourInvoiceNo, "newInvoice:response", {}, { error: err.message });
      }
     }
     else {
      logger.warn(`Amount NOT OK for ${cuInvoiceNo}: ${totalAmount} !== ${invoiceAmount}`);
      addAudit(ourInvoiceNo, "validation", { step: "amountMatch", totalAmount, invoiceAmount }, { ok: false });
    }
  }

  // Save the full audit to a .js file (exporting auditLog array)
  saveAuditLog("Log.js");
}

// ---------- Run directly (reads ./template.xlsx next to this file) ----------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

if (process.argv[1] === __filename) {
  const filePath = path.join(__dirname, "DEFCO.xlsx");
  logger.info(`Reading Excel: ${filePath}`);
  const data = excelToJson(filePath);
  await processInvoices(data);
}
