import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, '../../..', 'data', 'seed_datasets.json');

export const loadDatasets = () => {
  const raw = fs.readFileSync(dataPath, 'utf8');
  return JSON.parse(raw);
};

export const normalize = (value) =>
  String(value ?? '')
    .trim()
    .toLowerCase();

export let datasets = loadDatasets();

export const getDistinctValues = (field) =>
  [...new Set(datasets.map((dataset) => dataset[field]).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b),
  );

export const buildDatasetId = () => {
  const prefix = 'UP-NEW';
  const existingCount = datasets.filter((dataset) => dataset.id.startsWith(prefix)).length + 1;
  const suffix = String(existingCount).padStart(3, '0');
  return `${prefix}-${suffix}`;
};
