const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema(
    {
        association: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
        donation: { type: mongoose.Schema.Types.ObjectId, ref: "donation", required: true, unique: true },
        status: { type: String, enum: ["Active", "Cancelled", "Completed"], default: "Active" },
        reservedAt: { type: Date, default: Date.now },
        completedAt: { type: Date },
    },
    { timestamps: true }
);

const reservationModel = mongoose.model("reservation", reservationSchema);
module.exports = reservationModel;
