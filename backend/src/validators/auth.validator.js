function validateRegister(req, res, next) {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
        return res.status(400).json({ status: "failed", statusCode: 400, message: "Name, email and password are required" });
    }

    next();
}

module.exports = { validateRegister };
