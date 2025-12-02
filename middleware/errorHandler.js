const { ERRORS, sendError } = require('../utils/errors');

const errorHandler = (err, req, res, next) => {
  console.error('Глобальная ошибка:', err);
  
  if (err.statusCode) {
    const response = { 
      success: false, 
      error: { code: err.statusCode, message: err.message } 
    };
    if (process.env.NODE_ENV === 'development') response.error.stack = err.stack;
    return res.status(err.statusCode).json(response);
  }
  
  sendError(res, ERRORS.SERVER_ERROR, 
    process.env.NODE_ENV === 'development' ? err.message : 'Внутренняя ошибка сервера'
  );
};

module.exports = errorHandler;