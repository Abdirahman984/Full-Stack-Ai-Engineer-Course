export const errorHandler = (erro, req, res, next) => {
    const status = erro.statusCode || 500

    res.status(status).json({
        success: false,
        status,
        message: erro.message || "something went wrong please read you code "
    })

    next();


}