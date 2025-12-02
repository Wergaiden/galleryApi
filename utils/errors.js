const ERRORS = {
  NOT_FOUND: { code: 404, message: 'Ресурс не найден' },
  VALIDATION_ERROR: { code: 400, message: 'Ошибка валидации данных' },
  SERVER_ERROR: { code: 500, message: 'Внутренняя ошибка сервера' },
  BAD_REQUEST: { code: 400, message: 'Неверный запрос' }
};

const createError = (type, customMessage = null) => ({
  success: false,
  error: {
    code: type.code,
    message: customMessage || type.message,
    type: Object.keys(ERRORS).find(key => ERRORS[key] === type)
  }
});

const sendError = (res, errorType, customMessage = null) => {
  res.status(errorType.code).json(createError(errorType, customMessage));
};

module.exports = { ERRORS, createError, sendError };
