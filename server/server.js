const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(cors({
    origin: "https://69c097f7fd0be640e73cef73--spectacular-basbousa-d2f67c.netlify.app"
}));
app.use(express.json());

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected successfully"))
    .catch((error) => console.log("MongoDB connection error:", error));

app.use("/api/personal", require("./routes/personalRoutes"));
app.use("/api/credentials", require("./routes/credentialRoutes"));
app.use("/api/academic", require("./routes/academicRoutes"));
app.use("/api/capstone", require("./routes/capstoneRoutes"));
app.use("/api/professional", require("./routes/professionalRoutes"));

app.get("/", (req, res) => {
    res.send("Portfolio API is running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});