const mongoose = require("mongoose");

const professionalSchema = new mongoose.Schema(
  {
    workSamples: {
      type: [String],
      default: [],
    },
    volunteerWork: {
      type: [String],
      default: [],
    },
    awards: {
      type: [String],
      default: [],
    },
    recommendations: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Professional", professionalSchema);