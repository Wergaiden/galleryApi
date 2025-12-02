const { ERRORS, sendError } = require('../utils/errors');

const validateNumber = (value, paramName) => {
  if (value && isNaN(parseInt(value))) {
    return `Параметр '${paramName}' должен быть числом`;
  }
  return null;
};

const validateQueryParams = (req, res, next) => {
  const { page, limit, minYear, maxYear, minPrice, maxPrice } = req.query;
  
  const validations = [
    { value: page, name: 'page' },
    { value: limit, name: 'limit' },
    { value: minYear, name: 'minYear' },
    { value: maxYear, name: 'maxYear' },
    { value: minPrice, name: 'minPrice' },
    { value: maxPrice, name: 'maxPrice' }
  ];
  
  for (const { value, name } of validations) {
    const error = validateNumber(value, name);
    if (error) return sendError(res, ERRORS.VALIDATION_ERROR, error);
  }
  
  if (minYear && maxYear && parseInt(minYear) > parseInt(maxYear)) {
    return sendError(res, ERRORS.VALIDATION_ERROR, `'${minYear}' не может быть больше '${maxYear}'`);
  }
  
  if (minPrice && maxPrice && parseInt(minPrice) > parseInt(maxPrice)) {
    return sendError(res, ERRORS.VALIDATION_ERROR, `'${minPrice}' не может быть больше '${maxPrice}'`);
  }
  
  next();
};

module.exports = validateQueryParams;

