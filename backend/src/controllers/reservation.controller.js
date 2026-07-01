const reservationModel = require("../models/Reservation.model");
const donationModel = require("../models/Donation.model");
const { SuccessResponse, FailedResponse } = require("../views/response");

async function getReservations(req, res, next) {
    try {
        const filter = {};
        if (req.user.role === "association") {
            filter.association = req.user._id;
        }
        const reservations = await reservationModel
            .find(filter)
            .populate({
                path: "donation",
                populate: {
                    path: "donor",
                    select: "name",
                },
            })
            .sort({ reservedAt: -1 });

        res.status(200).json(new SuccessResponse({ reservations }, 200));
    } catch (error) {
        next(error);
    }
}

async function createReservation(req, res, next) {
    try {
        const donation = await donationModel.findById(req.body.donation);

        if (!donation) {
            return res.status(404).json(new FailedResponse(404, "Donation not found"));
        }

        if (donation.status !== "Available") {
            return res.status(400).json(new FailedResponse(400, "Donation is not available"));
        }

        const existingReservation = await reservationModel.findOne({ donation: donation._id, status: "Active" });
        if (existingReservation) {
            return res.status(400).json(new FailedResponse(400, "Donation already reserved"));
        }

        const reservation = await reservationModel.create({
            association: req.user._id,
            donation: donation._id,
        });

        donation.status = "Reserved";
        await donation.save();

        res.status(201).json(new SuccessResponse({ reservation }, 201));
    } catch (error) {
        next(error);
    }
}

async function cancelReservation(req, res, next) {
    try {
        const reservation = await reservationModel.findById(req.params.id);

        if (!reservation) {
            return res.status(404).json(new FailedResponse(404, "Reservation not found"));
        }

        if (reservation.association.toString() !== req.user._id.toString() && req.user.role !== "admin") {
            return res.status(403).json(new FailedResponse(403, "Forbidden"));
        }

        await donationModel.findByIdAndUpdate(reservation.donation, { status: "Available" });

        await reservation.deleteOne();

        res.status(200).json(new SuccessResponse({ message: "Reservation cancelled successfully" }, 200));
    } catch (error) {
        next(error);
    }
}

async function completeReservation(req, res, next) {
    try {
        const reservation = await reservationModel.findById(req.params.id);
        if (!reservation) {
            return res.status(404).json(new FailedResponse(404, "Reservation not found"));
        }
        if (reservation.status !== "Active") {
            return res.status(400).json(new FailedResponse(400, "Reservation is not active"));
        }
        reservation.status = "Completed";
        reservation.completedAt = new Date();
        await reservation.save();

        await donationModel.findByIdAndUpdate(reservation.donation, { status: "Completed" });

        res.status(200).json(new SuccessResponse({ reservation }, 200));
    } catch (error) {
        next(error);
    }
}

async function getDashboard(req, res, next) {
    try {
        const associationId = req.user._id;
        /**
         * TODO: expiration soon
         */
        const [
            available,
            reservations,
            activeReservations,
            completedReservations,
            recentDonations
        ] = await Promise.all([
            donationModel.countDocuments({
                status: "Available",
            }),
            reservationModel.countDocuments({
                association: associationId,
            }),
            reservationModel.countDocuments({
                association: associationId,
                status: "Active",
            }),
            reservationModel.countDocuments({
                association: associationId,
                status: "Completed",
            }),
            donationModel.find({
                status: "Available",
            })
                .populate("donor", "name")
                .sort({ createdAt: -1 })
                .limit(5)
                .select("title quantity status donor createdAt"),
        ]);

        res.status(200).json(
            new SuccessResponse({
                stats: {
                    available,
                    reservations,
                    reserved: activeReservations,
                    completed: completedReservations,
                },
                recentDonations,
            }, 200)
        );
    } catch (error) {
        next(error);
    }
}

module.exports = { getReservations, createReservation, cancelReservation, completeReservation, getDashboard };
