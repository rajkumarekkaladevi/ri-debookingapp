const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {

    try {

        console.log("========== AUTH ==========");

        const authHeader = req.headers.authorization;

        console.log("Authorization Header:", authHeader);

        if (!authHeader) {
            return res.status(401).json({
                message: "No Token Provided"
            });
        }

        if (!authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Invalid Authorization Header"
            });
        }

        const token = authHeader.split(" ")[1];

        console.log("TOKEN RECEIVED:", token);

        const decoded = jwt.verify(token, "mysecretkey");

        console.log("DECODED:", decoded);

        req.user = decoded;

        next();

    } catch (error) {

        console.log("JWT ERROR:", error.message);

        return res.status(401).json({
            message: "Invalid Token"
        });

    }

};

module.exports = authMiddleware;