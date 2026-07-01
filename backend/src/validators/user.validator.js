function validateUserUpdate(req, res, next) {
    const { email, phone } = req.body;

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ status: "failed", statusCode: 400, message: "Invalid email format" });
    }

    if (phone && phone.length < 8) {
        return res.status(400).json({ status: "failed", statusCode: 400, message: "Phone must be at least 8 characters" });
    }

    next();
}

module.exports = { validateUserUpdate };
