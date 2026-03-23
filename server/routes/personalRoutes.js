const express = require("express");
const router = express.Router();
const Personal = require("../models/Personal");

// GET all personal data
router.get("/", async (req, res) => {
    try {
        const personalData = await Personal.find().sort({ createdAt: -1 });
        res.json(personalData);
    } catch (error) {
        res.status(500).json({ message: "Error fetching personal data", error: error.message });
    }
});

// POST new personal data
router.post("/", async (req, res) => {
    try {
        const newPersonal = new Personal(req.body);
        const savedPersonal = await newPersonal.save();
        res.status(201).json(savedPersonal);
    } catch (error) {
        res.status(400).json({ message: "Error creating personal data", error: error.message });
    }
});

module.exports = router;