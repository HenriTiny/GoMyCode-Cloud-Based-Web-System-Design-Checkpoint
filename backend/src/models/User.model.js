const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        password: { type: String, required: true, minlength: 6 },
        role: { type: String, enum: ["donor", "association", "admin"], default: "donor" },
        phone: { type: String, trim: true },
        address: { type: String, trim: true },
        isVerified: { type: Boolean, default: true },
    },
    { timestamps: true }
);

const userModel = mongoose.model("user", userSchema);
module.exports = userModel;