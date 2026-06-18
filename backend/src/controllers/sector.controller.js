import { sectorService } from '../services/index.js';

export const fetchSectors = (req, res, next) => {
  try {
    res.status(200).json(sectorService.listSectors());
  } catch (error) {
    next(error);
  }
};
