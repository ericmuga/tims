// src/utils/auditLog.js
import fs from "fs";
import path from "path";

const auditData = [];

/**
 * Add a record to the audit log
 * @param {string} invoiceNo - The current row invoice no (e.g. "IN00165820")
 * @param {string} action - The type of request ("transaction", "creditNote", "newInvoice", "pinVerify")
 * @param {object} request - The request payload or URL
 * @param {object} response - The response payload (or error message)
 */
export function addAudit(invoiceNo, action, request, response) {
  auditData.push({
    invoiceNo,
    action,
    request,
    response,
    timestamp: new Date().toISOString()
  });
}

/**
 * Write the audit log into a .js file
 * The file will export an array `auditLog`
 */
export function saveAuditLog(filename = "Log.js") {
  const filePath = path.resolve(filename);
  const fileContent = `// Auto-generated audit log\nexport const auditLog = ${JSON.stringify(auditData, null, 2)};\n`;
  fs.writeFileSync(filePath, fileContent, "utf-8");
  console.log(`✅ Audit log saved to ${filePath}`);
}
