const express = require("express");
const router = express.Router();
const Credential = require("../models/Credential");

// GET all credentials
router.get("/", async (req, res) => {
    try {
        const credentials = await Credential.find().sort({ createdAt: -1 });
        res.json(credentials);
    } catch (error) {
        res.status(500).json({ message: "Error fetching credentials", error: error.message });
    }
});

// POST a new credential
router.post("/", async (req, res) => {
    try {
        const newCredential = new Credential(req.body);
        const savedCredential = await newCredential.save();
        res.status(201).json(savedCredential);
    } catch (error) {
        res.status(400).json({ message: "Error creating credential", error: error.message });
    }
});

module.exports = router;