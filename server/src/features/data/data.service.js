import csv from "async-csv";
import { readFile } from "node:fs/promises";

export const loadCsv = async () => {
  const csvString = await readFile("./data/terrorData.csv", "utf-8");
  const rows = await csv.parse(csvString, { columns: true });
  
  return rows;
};