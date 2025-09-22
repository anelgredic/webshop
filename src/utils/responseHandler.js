function successResponse(res, status, message, data) {
  res.status(status).send({
    success: true,
    message,
    data,
  });
}

function errorResponse(res, error) {
  res.status(error.status || 500).send({
    success: false,
    message: error.message || "Internal server error",
    data: null,
  });
}

module.exports = { successResponse, errorResponse };
