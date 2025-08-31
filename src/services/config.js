
export const deviceLookup = {
// Map your CU / device identifiers from Excel to base URLs (IP:port)
// Key can be CU No (recommended). Edit to match your environment.
// Example:
// 'CU-001': 'http://41.90.245.201:8086',
// 'CU-NAIROBI-01': 'http://41.90.245.202:8086',
};


export const endpoints = {
// Adjust if your API differs. Kept separate so it’s one change.
transactionByNumber: (baseUrl, txnNumber) => `${baseUrl}/api/v3/transactions/${txnNumber}`,
// If your API uses different POST paths, change here:
createCreditNote: (baseUrl) => `${baseUrl}/api/v3/invoices/credit`,
createInvoice: (baseUrl) => `${baseUrl}/api/v3/invoices`,
};


export const devices = {
  "KRAMW009202207054441": "http://41.90.240.2:8086/api/v3/",
  "KRAMW009202207054446": "http://41.90.245.47:8086/api/v3/",
  "KRAMW009202207054149": "http://41.90.19.94:8086/api/v3/",
  "KRAMW009202207054439": "http://41.90.245.58:8086/api/v3/",
  "KRAMW009202207054443": "http://41.90.245.59:8086/api/v3/",
  "KRAMW009202207054444": "http://41.90.245.61:8086/api/v3/",
  "KRAMW009202208097243": "http://41.90.245.62:8086/api/v3/",
  "KRAMW009202207054440": "http://41.90.245.65:8086/api/v3/",
  "KRAMW009202207054442": "http://41.90.245.66:8086/api/v3/",
  "KRAMW009202207054183": "http://41.90.245.204:8086/api/v3/",
  "KRAMW009202207054445": "http://41.90.245.62:8086/api/v3/",
  "KRAMW009202208097244": "http://41.90.245.201:8086/api/v3/",
  "KRAMW009202208097386": "http://100.100.2.185:8086/api/v3/"
};


export const defaultCashier = process.env.DEFAULT_CASHIER || 'SYSTEM';
export const apiTimeoutMs = Number(process.env.API_TIMEOUT_MS || 30000);
export const authBearer = process.env.AUTH_BEARER || null;


// =============== src/services/http.js =================
// import axios from 'axios';
// import { apiTimeoutMs, authBearer } from './config.js';


export function makeHttp() {
const headers = {};
if (authBearer) headers['Authorization'] = `Bearer ${authBearer}`;
return axios.create({ timeout: apiTimeoutMs, headers });
}