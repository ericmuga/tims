// =============== README (usage notes) =================
// 1) npm i
// 2) Create .env (see template above) and fill your SQL + optional AUTH_BEARER.
// 3) Populate deviceLookup in src/services/config.js (keyed by the "CU No" column). Example:
// export const deviceLookup = {
// '': 'http://41.90.245.201:8086', // if your Excel has blank CU No but you still know the device
// 'CU-001': 'http://41.90.245.201:8086',
// 'DEFAULT': 'http://41.90.245.201:8086'
// };
// 4) If your POST endpoints differ, adjust endpoints.createCreditNote/createInvoice.
// 5) Run: npm run dev
// 6) POST /process-excel with form-data key=file (the Excel). The service will:
// - For each row: lookup device -> GET remaining -> POST credit note (wrong buyer) -> POST new invoice (correct buyer) -> log everything.
// 7) GET /export-log to download the log as Excel.
// Log columns include request/response JSON for auditing.
//
// Header expectations (exact):
// Our Invoice No | Cu Invoice No | CU No | Wrong Buyer Pin | Wrong Buyer Name | Correct Buyer PIN | Correct Buyer Name | Invoice Amount-Inclusive | Remaining Amount
//
// Implementation choices:
// - Credit note uses a single item named "CreditAdjust" with totalAmount = remaining amount from the transaction API.
// - Reinvoicing uses a single item named "ReinvoicedAmount" with unitPrice = remaining amount and quantity = 1.
// - TraderSystemInvoiceNumber is set to the original "Our Invoice No" from Excel.
// - If your API requires additional fields (HS codes, payment array, etc.), add them in invoiceService.js.
// - If your transaction API’s remaining field has a different name, adjust fetchRemainingAmount in transactionService.js.