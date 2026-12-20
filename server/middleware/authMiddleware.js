// Import jsonwebtoken to verify authentication tokens
const jwt = require("jsonwebtoken");

// Middleware to protect routes from unauthenticated requests
const protect = (req, res, next) => {

    // Get the Authorization header from the incoming request
    const authHeader = req.headers.authorization;

    // Check whether the header contains a Bearer token
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Not authorized, no token provided"
        });
    }

    // Extract the token after "Bearer "
    const token = authHeader.split(" ")[1];

    try {
        // Verify the token using our secret key
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach the decoded user information to the request
        req.user = decoded;

        // Allow the request to continue to the route controller
        next();

    } catch (error) {
        // Reject requests with invalid or expired tokens
        return res.status(401).json({
            message: "Not authorized, invalid token"
        });
    }
};

// Export the middleware so routes can use it
module.exports = protect;