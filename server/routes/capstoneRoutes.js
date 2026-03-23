const express = require("express");
const router = express.Router();
const Capstone = require("../models/Capstone");

// GET all capstone entries
router.get("/", async (req, res) => {
    try {
        const capstones = await Capstone.find().sort({ createdAt: -1 });
        res.json(capstones);
    } catch (error) {
        res.status(500).json({ message: "Error fetching capstone data", error: error.message });
    }
});

// POST a new capstone entry
router.post("/", async (req, res) => {
    try {
        const newCapstone = new Capstone(req.body);
        const savedCapstone = await newCapstone.save();
        res.status(201).json(savedCapstone);
    } catch (error) {
        res.status(400).json({ message: "Error creating capstone entry", error: error.message });
    }
});

module.exports = router;