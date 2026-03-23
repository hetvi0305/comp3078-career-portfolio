const mongoose = require("mongoose");

const credentialSchema = new mongoose.Schema(
    {
        title: {
        type: String,
        required: true,
        trim: true,
        },
        institution: {
        type: String,
        required: true,
        trim: true,
        },
        year: {
        type: String,
        required: true,
        trim: true,
        },
        type: {
        type: String,
        required: true,
        trim: true,
        },
        description: {
        type: String,
        default: "",
        trim: true,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Credential", credentialSchema);