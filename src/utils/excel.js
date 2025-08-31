// excelUtils.js
import XLSX from "xlsx";
import fs from "fs";

import { fileURLToPath } from "url";
import path from "path";
/**
 * Reads an Excel file and converts the first sheet to JSON.
 * @param {string} filePath - Path to the Excel file
 * @returns {Array<Object>} rows as JSON objects
 */
export function excelToJson(filePath) {
    // console.log(`Reading Excel file from: ${filePath}`);
  // 1. Read the file from disk
  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }

  const workbook = XLSX.readFile(filePath);

  // 2. Pick the first sheet
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];

  // 3. Convert to JSON
  const jsonData = XLSX.utils.sheet_to_json(sheet, { defval: "" });

  return jsonData;
}

// import { excelToJson } from "./excelUtils.js";



// // Example usage (run directly with node):
// const data = excelToJson("./template.xlsx");
// console.log(data);
