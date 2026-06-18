import { getDistinctValues } from '../utils/data.util.js';

export const listDepartments = () => getDistinctValues('department');
