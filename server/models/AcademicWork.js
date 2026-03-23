const mongoose = require("mongoose");

const academicWorkSchema = new mongoose.Schema(
    {
        title: {
        type: String,
        required: true,
        trim: true,
        },
        course: {
        type: String,
        required: true,
        trim: true,
        },
        description: {
        type: String,
        required: true,
        trim: true,
        },
        technologies: {
        type: [String],
        default: [],
        },
        image: {
        type: String,
        default: "",
        trim: true,
        },
        githubLink: {
        type: String,
        default: "",
        trim: true,
        },
        liveLink: {
        type: String,
        default: "",
        trim: true,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("AcademicWork", academicWorkSchema);