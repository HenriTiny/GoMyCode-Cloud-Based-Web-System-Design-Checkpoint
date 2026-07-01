const jwt = require("jsonwebtoken");
const userModel = require("../models/User.model");
const { FailedResponse } = require("../views/response");

async function protect(req, res, next) {
    try {
        const authHeader = req.headers.authorization || "";
        const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;

        if (!token) {
            return res.status(401).json(new FailedResponse(401, "No token provided"));
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json(new FailedResponse(401, "User not found"));
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json(new FailedResponse(401, "Invalid token"));
    }
}

function authorize(...roles) {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json(new FailedResponse(403, "Forbidden"));
        }
        next();
    };
}

module.exports = { protect, authorize };
