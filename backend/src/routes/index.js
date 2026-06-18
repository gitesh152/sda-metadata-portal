import express from 'express';
import datasetRoute from './dataset.route.js';
import sectorRoute from './sector.route.js';
import departmentRoute from './department.route.js';

const router = express.Router();

router.use('/datasets', datasetRoute);
router.use('/sectors', sectorRoute);
router.use('/departments', departmentRoute);

/** Health check API - useful for uptime monitoring */
router.get('/health', (_req, res) => res.status(200).json({ status: 'ok' }));

export default router;
