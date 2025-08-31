import axios from "axios";
import { devices } from "./config.js";

export async function processInvoices(invoices) {
  for (const row of invoices) {
    const cuInvoiceNo = row["Cu Invoice No"];
    const cuNo = row["CU No"];

    if (!cuInvoiceNo || !cuNo) {
      console.log(`Skipping row (missing Cu Invoice No or CU No):`, row);
      continue;
    }

    // Look up device base URL
    const baseUrl = devices[cuNo];
    if (!baseUrl) {
      console.log(`❌ No device mapping found for CU No: ${cuNo}`);
      continue;
    }

    const url = `${baseUrl}transactions/${cuInvoiceNo}`;
    console.log(`➡️ Fetching transaction for ${cuInvoiceNo} from ${baseUrl}`);

    try {
      const response = await axios.get(url, { timeout: 15000 });
      console.log("✅ Success:", cuInvoiceNo, response.data);
    } catch (err) {
      console.error("❌ Failed:", cuInvoiceNo, err.message);
    }
  }
}
