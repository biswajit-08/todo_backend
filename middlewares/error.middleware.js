const errormiddleware = (err, req, res, next) => {
    try {

        let error = { ...err };// Clone the error object
        error.message = err.message;// Preserve the original error message
        console.log(err.name    );

         console.error("🔥 Error caught in middleware:");
        console.error("Name:", err.name);
        console.error("Message:", err.message);
        console.error("Code:", err.code);
        console.error("Stack:", err.stack);

        // Handle specific Mongoose errors
        if (err.name === "CastError") // Invalid ObjectId
            {
            const message = `Resource not found. Invalid: ${err.path}`; //
            error = new Error(message);// Create a new error with a custom message
            error.statusCode = 400;// Bad Request
        }
        if (err.name === "ValidationError") // Mongoose validation error
            {
            const message = Object.values(err.errors).map((val) => val.message).join(", ");
            error = new Error(message);
            error.statusCode = 400;
        }
        if (err.code === 11000) // Duplicate key error
            {
            const message = `Duplicate field value entered for ${Object.keys(err.keyValue)} field, please use another value.`;
            error = new Error(message);
            error.statusCode = 400;
        }       
        res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Internal Server Error",
        }); // Send the error response
    }
    catch (error) // Log the error for debugging
    {
        next(error);// Pass to the next middleware
    }
}

export default errormiddleware;