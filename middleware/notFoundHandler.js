const { ERRORS, sendError } = require('../utils/errors');

const notFoundHandler = (req, res) => {
  sendError(res, ERRORS.NOT_FOUND, `Маршрут '${req.method} ${req.originalUrl}' не найден`);
};

module.exports = notFoundHandler;
