module.exports = function errorHandler(err, req, res, _next) {
  console.error('\x1b[31mError:\x1b[0m', err.message);

  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({
      success: false,
      message: 'A student with this email or student ID already exists',
    });
  }

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal server error',
  });
};
