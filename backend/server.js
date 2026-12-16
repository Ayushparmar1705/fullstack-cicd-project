const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
app.use(cors());

const mongoUri = process.env.MONGO_URI || process.env.MONGO_URL;

if (!mongoUri) {
    console.error("MongoDB URI is not configured. Set MONGO_URI in backend/.env.");
    process.exit(1);
}

mongoose.connect(mongoUri)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => {
        console.error("MongoDB connection failed:", err);
        process.exit(1);
    });
app.get("/api", (req, res) => {
    res.json({
        message: "Backend Running Successfully"
    });
});
const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});