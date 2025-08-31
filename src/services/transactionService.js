// =============== src/services/transactionService.js =================
import { makeHttp } from './http.js';
import { endpoints } from './config.js';


const http = makeHttp();


export async function fetchRemainingAmount(baseUrl, txnNumber) {
const url = endpoints.transactionByNumber(baseUrl, txnNumber);
const { data } = await http.get(url);
// Try to be resilient to payload shapes
// Preferred: data.remainingAmount (number)
// Fallbacks: data.balance, data.amountDue, or compute = total - paid
let remaining = null;
if (data == null) throw new Error('Empty transaction response');
if (typeof data.remainingAmount === 'number') remaining = data.remainingAmount;
else if (typeof data.balance === 'number') remaining = data.balance;
else if (typeof data.amountDue === 'number') remaining = data.amountDue;
else if (typeof data.totalAmount === 'number' && typeof data.amountPaid === 'number') remaining = data.totalAmount - data.amountPaid;
if (remaining == null) throw new Error('Could not determine remaining amount from transaction payload');
return { remaining, raw: data };
}