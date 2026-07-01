const mongoose = require("mongoose");

async function connectToDb() {
    try {
        await mongoose.connect(process.env.DB_LINK, {
            dbName: process.env.DB_NAME || "foodshare",
        });
        console.log("connected to MongoDB");
    } catch (error) {
        console.error("database connection failed:", error.message);
    }
}

module.exports = { connectToDb };