import Joi from 'joi';

export const getDatasetsSchema = Joi.object({
  sector: Joi.string(),

  classification: Joi.string().valid('Public', 'Restricted', 'Confidential'),

  status: Joi.string().valid('Registered', 'Pending Review'),

  search: Joi.string().trim().max(100),
});

export const getDatasetSchemaById = Joi.object({
  id: Joi.string().required(),
});

export const addDatasetsSchema = Joi.object({
  id: Joi.string()
    .trim()
    .pattern(/^UP-[A-Z]{3}-\d{3}$/),

  title: Joi.string().trim().required(),

  department: Joi.string().trim().required(),

  sector: Joi.string().trim().required(),

  record_count: Joi.number().default(0),

  formats: Joi.array()
    .items(Joi.string().valid('CSV', 'XLSX', 'JSON', 'API', 'PDF', 'GeoJSON'))
    .min(1)
    .required(),

  update_frequency: Joi.string()
    .valid('Daily', 'Monthly', 'Quarterly', 'Annual', 'Seasonal', 'One-time')
    .required(),

  last_updated: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .default(() => new Date().toISOString().slice(0, 10)),

  coverage: Joi.string()
    .valid('Village', 'Block', 'District', 'City', 'Division', 'State')
    .required(),

  description: Joi.string().trim().required(),

  classification: Joi.string().valid('Public', 'Restricted', 'Confidential').required(),

  status: Joi.string().valid('Registered', 'Pending Review').default('Pending Review'),

  tags: Joi.array().items(Joi.string()).default([]),
});
