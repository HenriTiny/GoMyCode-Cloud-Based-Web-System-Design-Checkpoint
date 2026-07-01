const { ErrorResponse } = require("../views/response");

function errorMiddleware(error, req, res, next) {
    console.error({
        message: error.message,
        stack: error.stack,
        route: req.originalUrl,
        method: req.method,
    });

    const statusCode = error.statusCode || 500;
    res.status(statusCode).json(new ErrorResponse(error.message, statusCode));
}

module.exports = errorMiddleware;
