// =============== src/services/excelService.js =================
// Insert initial log row
const logId = await insertLogRow({
OurInvoiceNo: ourInvoiceNo,
CuInvoiceNo: cuInvoiceNo,
CuNo: cuNo,
WrongBuyerPin: wrongBuyerPin,
WrongBuyerName: wrongBuyerName,
CorrectBuyerPin: correctBuyerPin,
CorrectBuyerName: correctBuyerName,
InvoiceAmount: invoiceAmount,
Status: 'STARTED',
BaseUrl: baseUrl,
});


try {
// 1) Fetch remaining amount
const txn = await fetchRemainingAmount(baseUrl, cuInvoiceNo);
const remaining = Number(txn.remaining);
await updateLogRow(logId, { RemainingAmount: remaining, TransactionResponse: JSON.stringify(txn.raw) });


// 2) Credit note against the original (wrong) buyer using remaining amount
const credit = await postCreditNote(baseUrl, {
remainingAmount: remaining,
wrongBuyerName,
wrongBuyerPin,
relevantNumber: cuInvoiceNo,
});
await updateLogRow(logId, {
CreditNoteRequest: JSON.stringify(credit.request),
CreditNoteResponse: JSON.stringify(credit.response),
});


// 3) New invoice to the correct buyer for the same remaining amount
const invoice = await postNewInvoice(baseUrl, {
remainingAmount: remaining,
correctBuyerName,
correctBuyerPin,
traderSystemInvoiceNumber: ourInvoiceNo,
});
await updateLogRow(logId, {
NewInvoiceRequest: JSON.stringify(invoice.request),
NewInvoiceResponse: JSON.stringify(invoice.response),
Status: 'DONE',
});


results.push({ row: idx + 2, ourInvoiceNo, cuInvoiceNo, status: 'DONE', remaining });
} catch (err) {
await updateLogRow(logId, { Status: 'FAILED', NewInvoiceResponse: err.message });
results.push({ row: idx + 2, ourInvoiceNo, cuInvoiceNo, status: 'FAILED', error: err.message });
}
}


return { processed: results.length, results };
}


export async function exportLogToXlsx() {
const rows = await fetchAllLogs();
const ws = XLSX.utils.json_to_sheet(rows);
const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, 'Log');
const outDir = path.resolve('./.out');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);
const filename = `InvoiceReissueLog_${new Date().toISOString().replace(/[:.]/g, '-')}.xlsx`;
const filePath = path.join(outDir, filename);
XLSX.writeFile(wb, filePath);
return { filePath, filename };
}