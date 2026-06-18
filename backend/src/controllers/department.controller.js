import { departmentService } from '../services/index.js';

export const fetchDepartments = (req, res, next) => {
  try {
    res.status(200).json(departmentService.listDepartments());
  } catch (error) {
    next(error);
  }
};
