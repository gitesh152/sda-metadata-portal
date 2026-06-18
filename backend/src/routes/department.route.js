import express from 'express';
import { departmentController } from '../controllers/index.js';

const router = express.Router();

router.get('/', departmentController.fetchDepartments);

export default router;
