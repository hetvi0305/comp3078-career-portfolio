const mongoose = require("mongoose");

const personalSchema = new mongoose.Schema({
    name: String,
    bio: String,
    resume: String,
    coverLetter: String,
    careerGoal: String,
    email: String,
    linkedin: String,
    github: String
});

module.exports = mongoose.model("Personal", personalSchema);