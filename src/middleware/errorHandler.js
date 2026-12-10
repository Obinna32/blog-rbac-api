function notFound(req, res){
    res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}`});
}

function errorHandler(err, req, res, next){
    let status = err.statusCode || 500;
    let message = err.message || 'Something went wrong';

    if (err.name === "Validation Error"){
        status = 400;
        message = Object.values(err.errors).map((e) => e.message).join(", ");
    }

    if(err.name ==="CastError"){
        status=400;
        message = `Invalid ${err.path}: ${err.value}`;
    }

    if (err.code === 11000){
        status = 409;
        message = `That ${Object.keys(err.keyValue)[0]} is already in use`;
    }

    if (err.type === 'entity.parse.failed'){
        status = 400;
        message = 'Request body is not valid JSON';
    }

    if (status === 500) console.error(err);

    res.status(status).json({ success: false, message});
}

module.exports = {notFound, errorHandler};