const express = require("express");
const router = express.Router();
const AcademicWork = require("../models/AcademicWork");

// GET all academic work samples
router.get("/", async (req, res) => {
    try {
        const academicWorks = await AcademicWork.find().sort({ createdAt: -1 });
        res.json(academicWorks);
    } catch (error) {
        res.status(500).json({ message: "Error fetching academic work", error: error.message });
    }
});

// POST a new academic work sample
router.post("/", async (req, res) => {
    try {
        const newAcademicWork = new AcademicWork(req.body);
        const savedAcademicWork = await newAcademicWork.save();
        res.status(201).json(savedAcademicWork);
    } catch (error) {
        res.status(400).json({ message: "Error creating academic work", error: error.message });
    }
});

module.exports = router;