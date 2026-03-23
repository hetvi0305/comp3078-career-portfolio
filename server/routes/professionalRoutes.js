const express = require("express");
const router = express.Router();
const Professional = require("../models/Professional");

// GET all professional data
router.get("/", async (req, res) => {
    try {
        const professionalData = await Professional.find().sort({ createdAt: -1 });
        res.json(professionalData);
    } catch (error) {
        res.status(500).json({ message: "Error fetching professional data", error: error.message });
    }
});

// POST new professional data
router.post("/", async (req, res) => {
    try {
        const newProfessional = new Professional(req.body);
        const savedProfessional = await newProfessional.save();
        res.status(201).json(savedProfessional);
    } catch (error) {
        res.status(400).json({ message: "Error creating professional data", error: error.message });
    }
});

module.exports = router;