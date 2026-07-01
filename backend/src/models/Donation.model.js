const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
    {
        donor: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
        title: { type: String, required: true, trim: true },
        description: { type: String, required: true, trim: true },
        category: { type: String, required: true, trim: true },
        quantity: { type: Number, required: true, min: 1 },
        expirationDate: { type: Date, required: true },
        status: { type: String, enum: ["Available", "Reserved", "Completed", "Cancelled"], default: "Available" },
    },
    { timestamps: true }
);

const donationModel = mongoose.model("donation", donationSchema);
module.exports = donationModel;
