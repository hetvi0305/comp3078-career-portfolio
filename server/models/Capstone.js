const mongoose = require("mongoose");

const capstoneSchema = new mongoose.Schema(
    {
        title: {
        type: String,
        required: true,
        trim: true,
        },
        summary: {
        type: String,
        required: true,
        trim: true,
        },
        vision: {
        type: String,
        default: "",
        trim: true,
        },
        businessRequirements: {
        type: String,
        default: "",
        trim: true,
        },
        projectPlan: {
        type: String,
        default: "",
        trim: true,
        },
        analysisDesign: {
        type: String,
        default: "",
        trim: true,
        },
        wireframes: {
        type: [String],
        default: [],
        },
        statusReports: {
        type: [String],
        default: [],
        },
        implementation: {
        type: String,
        default: "",
        trim: true,
        },
        technologies: {
        type: [String],
        default: [],
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Capstone", capstoneSchema);