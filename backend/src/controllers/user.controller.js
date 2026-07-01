const userModel = require("../models/User.model");
const { SuccessResponse, FailedResponse } = require("../views/response");

async function getAllUsers(req, res, next) {
    try {
        const users = await userModel.find().select("-password");
        res.status(200).json(new SuccessResponse({ users }, 200));
    } catch (error) {
        next(error);
    }
}

async function getUserById(req, res, next) {
    try {
        const userId = req.params.id;
        const user = await userModel.findById(userId).select("-password");

        if (!user) {
            return res.status(404).json(new FailedResponse(404, "User not found"));
        }

        res.status(200).json(new SuccessResponse({ user }, 200));
    } catch (error) {
        next(error);
    }
}

async function updateUser(req, res, next) {
    try {
        const userId = req.params.id;
        const user = await userModel.findById(userId);

        if (!user) {
            return res.status(404).json(new FailedResponse(404, "User not found"));
        }

        if (req.user.role !== "admin" && req.user._id.toString() !== userId) {
            return res.status(403).json(new FailedResponse(403, "Forbidden"));
        }

        const { name, email, phone, address, role } = req.body;
        const allowedRoles = ["donor", "association", "admin"];

        if (role && req.user.role !== "admin") {
            return res.status(403).json(new FailedResponse(403, "Only admins can change roles"));
        }

        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json(new FailedResponse(400, "Invalid email format"));
        }

        user.name = name || user.name;
        user.email = email || user.email;
        user.phone = phone || user.phone;
        user.address = address || user.address;
        user.role = allowedRoles.includes(role) ? role : user.role;

        await user.save();

        const safeUser = user.toObject();
        delete safeUser.password;

        res.status(200).json(new SuccessResponse({ user: safeUser }, 200));
    } catch (error) {
        next(error);
    }
}

async function deleteUser(req, res, next) {
    try {
        const userId = req.params.id;
        const user = await userModel.findById(userId);

        if (!user) {
            return res.status(404).json(new FailedResponse(404, "User not found"));
        }

        if (req.user.role !== "admin" && req.user._id.toString() !== userId) {
            return res.status(403).json(new FailedResponse(403, "Forbidden"));
        }

        await user.deleteOne();
        res.status(200).json(new SuccessResponse({ message: "User deleted" }, 200));
    } catch (error) {
        next(error);
    }
}

module.exports = { getAllUsers, getUserById, updateUser, deleteUser };