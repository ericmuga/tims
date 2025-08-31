// =============== src/services/invoiceService.js =================
import { makeHttp } from './http.js';
import { endpoints, defaultCashier } from './config.js';


const http2 = makeHttp();


export async function postCreditNote(baseUrl, {
remainingAmount, wrongBuyerName, wrongBuyerPin, relevantNumber, cashier = defaultCashier,
}) {
// Single-line credit note using remaining balance
const payload = {
invoiceType: 0,
transactionType: 1, // credit note
cashier,
items: [ { name: 'CreditAdjust', totalAmount: Number(remainingAmount) } ],
buyer: { buyerName: wrongBuyerName, pinOfBuyer: wrongBuyerPin },
relevantNumber,
};
const url = endpoints.createCreditNote(baseUrl);
const { data } = await http2.post(url, payload);
return { request: payload, response: data };
}


export async function postNewInvoice(baseUrl, {
remainingAmount, correctBuyerName, correctBuyerPin, traderSystemInvoiceNumber, cashier = defaultCashier,
}) {
// Minimal reinvoice: single-line reinvoiced amount
const payload = {
invoiceType: 0,
transactionType: 0, // normal invoice
cashier,
items: [ { name: 'ReinvoicedAmount', quantity: 1.0, unitPrice: Number(remainingAmount) } ],
buyer: { buyerName: correctBuyerName, pinOfBuyer: correctBuyerPin },
TraderSystemInvoiceNumber: traderSystemInvoiceNumber,
};
const url = endpoints.createInvoice(baseUrl);
const { data } = await http2.post(url, payload);
return { request: payload, response: data };
}