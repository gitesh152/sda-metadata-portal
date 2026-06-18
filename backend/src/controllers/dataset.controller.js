import { datasetService } from '../services/index.js';

export const fetchDatasets = (req, res, next) => {
  try {
    const filtered = datasetService.listDatasets(req.query);

    res.status(200).json({ count: filtered.length, datasets: filtered });
  } catch (error) {
    next(error);
  }
};

export const fetchDatasetById = (req, res, next) => {
  try {
    const dataset = datasetService.getDatasetById(req.params.id);

    if (!dataset) {
      return res.status(404).json({ message: 'Dataset not found' });
    }

    res.json(dataset);
  } catch (error) {
    next(error);
  }
};

export const createDataset = (req, res, next) => {
  try {
    const newDataset = datasetService.createDataset(req.body);
    res.status(201).json(newDataset);
  } catch (error) {
    next(error);
  }
};
