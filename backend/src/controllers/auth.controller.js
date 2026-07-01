const userModel = require("../models/User.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { SuccessResponse, FailedResponse } = require("../views/response");

async function register(req, res, next) {
    try {
        const { email, name, phone, address, password, role } = req.body;
        const existingUser = await userModel.findOne({ email });

        if (existingUser) {
            return res.status(400).json(new FailedResponse(400, "User already exists"));
        }

        const allowedRoles = ["donor", "association", "admin"];
        const userRole = allowedRoles.includes(role) ? role : "donor";
        const hashPassword = await bcrypt.hash(password, 10);

        const newUser = await userModel.create({
            email,
            name,
            phone,
            address,
            password: hashPassword,
            role: userRole,
        });

        const safeUser = newUser.toObject();
        delete safeUser.password;

        res.status(201).json(new SuccessResponse({ user: safeUser }, 201));
    } catch (error) {
        next(error);
    }
}

async function login(req, res, next) {
    try {
        const { email, password } = req.body;
        const existingUser = await userModel.findOne({ email });

        if (!existingUser) {
            return res.status(400).json(new FailedResponse(400, "Invalid credentials"));
        }

        const isPasswordValid = await bcrypt.compare(password, existingUser.password);
        if (!isPasswordValid) {
            return res.status(400).json(new FailedResponse(400, "Invalid credentials"));
        }

        const token = jwt.sign(
            { id: existingUser._id, role: existingUser.role },
            process.env.JWT_SECRET || "foodshare-secret",
            { expiresIn: "1d" }
        );

        const safeUser = existingUser.toObject();
        delete safeUser.password;

        res.status(200).json(new SuccessResponse({ data: token, user: safeUser }, 200));
    } catch (error) {
        next(error);
    }
}

module.exports = { register, login };