const express = require("express");
const reservationController = require("../controllers/reservation.controller");
const { protect, authorize } = require("../middlewares/auth.middleware");

const reservationRouter = express.Router();

reservationRouter.get("/", protect, reservationController.getReservations);
reservationRouter.get("/dashboard", protect, authorize("association", "admin"), reservationController.getDashboard);
reservationRouter.post("/", protect, authorize("association", "admin"), reservationController.createReservation);
reservationRouter.patch("/:id/cancel", protect, reservationController.cancelReservation);
reservationRouter.patch("/:id/complete", protect, authorize("association", "admin"), reservationController.completeReservation);

module.exports = reservationRouter;
