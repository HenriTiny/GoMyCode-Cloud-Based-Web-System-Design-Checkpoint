const donationModel = require("../models/Donation.model");
const reservationModel = require("../models/Reservation.model");
const { SuccessResponse, FailedResponse } = require("../views/response");

async function getDonations(req, res, next) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const donations = await donationModel
            .find({ status: "Available" })
            .populate("donor", "name email role")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await donationModel.countDocuments({ status: "Available" });

        res.status(200).json(new SuccessResponse({ donations, page, limit, total }, 200));
    } catch (error) {
        next(error);
    }
}

async function getDonationsDashboard(req, res, next) {
    try {
        const donorId = req.user.id;

        const [
            total,
            available,
            reserved,
            completed,
            cancelled,
            recentDonations,
        ] = await Promise.all([
            donationModel.countDocuments({ donor: donorId }),

            donationModel.countDocuments({
                donor: donorId,
                status: "Available",
            }),

            donationModel.countDocuments({
                donor: donorId,
                status: "Reserved",
            }),

            donationModel.countDocuments({
                donor: donorId,
                status: "Completed",
            }),

            donationModel.countDocuments({
                donor: donorId,
                status: "Cancelled",
            }),

            donationModel.find({ donor: donorId })
                .sort({ createdAt: -1 })
                .limit(5)
                .select("title quantity status createdAt"),
        ]);

        res.status(200).json(new SuccessResponse({
            stats: {
                total,
                available,
                reserved,
                completed,
                cancelled,
            },
            recentDonations,
        }));
    } catch (error) {
        next(error);
    }
}

async function myDonations(req, res, next) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const donations = await donationModel
            .find({ donor: req.user._id })
            .sort({ createdAt: -1 });

        res.status(200).json(new SuccessResponse({ donations, page, limit }, 200));
    } catch (error) {
        next(error);
    }
}

async function getDonationById(req, res, next) {
    try {
        const donation = await donationModel.findById(req.params.id).populate("donor", "name email role");

        if (!donation) {
            return res.status(404).json(new FailedResponse(404, "Donation not found"));
        }

        res.status(200).json(new SuccessResponse({ donation }, 200));
    } catch (error) {
        next(error);
    }
}

async function createDonation(req, res, next) {
    try {
        const donation = await donationModel.create({
            donor: req.user._id,
            title: req.body.title,
            description: req.body.description,
            category: req.body.category,
            quantity: req.body.quantity,
            expirationDate: req.body.expirationDate,
        });

        res.status(201).json(new SuccessResponse({ donation }, 201));
    } catch (error) {
        next(error);
    }
}

async function updateDonation(req, res, next) {
    try {
        const donation = await donationModel.findById(req.params.id);

        if (!donation) {
            return res.status(404).json(new FailedResponse(404, "Donation not found"));
        }

        if (req.user.role !== "admin" && donation.donor.toString() !== req.user._id.toString()) {
            return res.status(403).json(new FailedResponse(403, "You can only edit your own donation"));
        }

        const allowedFields = ["title", "description", "category", "quantity", "expirationDate", "status"];
        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) donation[field] = req.body[field];
        });

        await donation.save();
        res.status(200).json(new SuccessResponse({ donation }, 200));
    } catch (error) {
        next(error);
    }
}

async function deleteDonation(req, res, next) {
    try {
        const donation = await donationModel.findById(req.params.id);

        if (!donation) {
            return res.status(404).json(new FailedResponse(404, "Donation not found"));
        }

        if (req.user.role !== "admin" && donation.donor.toString() !== req.user._id.toString()) {
            return res.status(403).json(new FailedResponse(403, "You can only delete your own donation"));
        }

        await reservationModel.deleteMany({ donation: donation._id });
        await donation.deleteOne();

        res.status(200).json(new SuccessResponse({ message: "Donation deleted" }, 200));
    } catch (error) {
        next(error);
    }
}

module.exports = { getDonations, getDonationsDashboard, myDonations, getDonationById, createDonation, updateDonation, deleteDonation };
