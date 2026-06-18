/**
 * Middleware for validating requests
 */

const requestValidation = (schema, property = 'body') => {
  return (req, res, next) => {
    const input = req[property] ?? {};
    const { error, value } = schema.validate(input, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      return res.status(422).json({
        success: false,
        message: 'Validation failed',
        errors: error.details.map((detail) => ({
          field: detail.path.join('.'),
          message: detail.message,
        })),
      });
    }

    // req.query/req.params can be getter-only; mutate existing object instead of reassigning.
    if (property === 'body') {
      req.body = value;
    } else if (req[property] && typeof req[property] === 'object') {
      Object.keys(req[property]).forEach((key) => {
        delete req[property][key];
      });
      Object.assign(req[property], value);
    }

    next();
  };
};

export default requestValidation;
