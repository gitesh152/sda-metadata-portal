import express from 'express';
import { sectorController } from '../controllers/index.js';

const router = express.Router();

router.get('/', sectorController.fetchSectors);

export default router;
