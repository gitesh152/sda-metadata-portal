import express from 'express';
import { datasetController } from '../controllers/index.js';
import requestValidation from '../middlewares/request.validation.middleware.js';
import {
  addDatasetsSchema,
  getDatasetSchemaById,
  getDatasetsSchema,
} from '../validators/dataset.validation.js';

const router = express.Router();

router.post('/', requestValidation(addDatasetsSchema, 'body'), datasetController.createDataset);

router.get('/', requestValidation(getDatasetsSchema, 'query'), datasetController.fetchDatasets);

router.get(
  '/:id',
  requestValidation(getDatasetSchemaById, 'params'),
  datasetController.fetchDatasetById,
);

export default router;
