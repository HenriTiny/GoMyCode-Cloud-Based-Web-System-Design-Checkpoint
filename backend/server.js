const dotenv = require("dotenv");
dotenv.config();

const path = require("path");
const express = require("express");
const { connectToDb } = require("./src/config/db");
const { SuccessResponse, FailedResponse } = require("./src/views/response.js");
const authRouter = require("./src/routes/auth.routes.js");
const userRouter = require("./src/routes/user.routes.js");
const donationRouter = require("./src/routes/donation.routes.js");
const reservationRouter = require("./src/routes/reservation.routes.js");
const errorMiddleware = require("./src/middlewares/error.middleware.js");

const app = express();
const PORT = process.env.PORT || 3000;

const cors = require('cors');

app.use(express.json());
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.get("/health", (req, res) => {
    res.status(200).json(new SuccessResponse({ status: "ok" }, 200));
});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.use("/auth", authRouter);
app.use("/user", userRouter);
app.use("/donation", donationRouter);
app.use("/reservation", reservationRouter);

app.use(function (req, res) {
    console.log(`404 - Route not found: ${req.originalUrl}`);
    res.status(404).json(new FailedResponse(404, "404 not found"));
});

app.use(errorMiddleware);

app.listen(PORT, function () {
    connectToDb();
    console.log("FoodShare server running on port: " + PORT);
});