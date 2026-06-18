import { buildDatasetId, datasets, normalize } from '../utils/data.util.js';

const matchesFilter = (value, expected) =>
  expected ? normalize(value) === normalize(expected) : true;

export const listDatasets = ({ sector, classification, status, search } = {}) =>
  datasets.filter((dataset) => {
    const matchesSector = matchesFilter(dataset.sector, sector);
    const matchesClassification = matchesFilter(dataset.classification, classification);
    const matchesStatus = matchesFilter(dataset.status, status);
    const matchesSearch = search
      ? normalize(dataset.title).includes(normalize(search)) ||
        normalize(dataset.description).includes(normalize(search))
      : true;

    return matchesSector && matchesClassification && matchesStatus && matchesSearch;
  });

export const getDatasetById = (id) => datasets.find((dataset) => dataset.id === id);

export const createDataset = (payload = {}) => {
  const { id: datasetId, ...datasetData } = payload;
  const nextId = datasetId ?? buildDatasetId();

  if (datasets.some((dataset) => dataset.id === nextId)) {
    const error = new Error('Dataset ID already exists');
    error.status = 409;
    error.publicMessage = 'Dataset ID already exists';
    throw error;
  }

  const newDataset = {
    id: nextId,
    ...datasetData,
  };

  datasets.unshift(newDataset);
  return newDataset;
};
