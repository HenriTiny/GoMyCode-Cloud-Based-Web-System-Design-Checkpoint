const express = require("express");
const donationController = require("../controllers/donation.controller");
const { protect, authorize } = require("../middlewares/auth.middleware");
const { validateRequiredFields } = require("../validators/donation.validator");

const donationRouter = express.Router();

donationRouter.get("/", donationController.getDonations);
donationRouter.get("/dashboard", protect, authorize("donor", "admin"), donationController.getDonationsDashboard);
donationRouter.get("/my", protect, authorize("donor", "admin"), donationController.myDonations);
donationRouter.get("/:id", donationController.getDonationById);
donationRouter.post("/", protect, authorize("donor", "admin"), validateRequiredFields(["title", "description", "category", "quantity", "expirationDate"]), donationController.createDonation);
donationRouter.put("/:id", protect, authorize("donor", "admin"), donationController.updateDonation);
donationRouter.delete("/:id", protect, authorize("donor", "admin"), donationController.deleteDonation);

module.exports = donationRouter;
