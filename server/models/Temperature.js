const mongoose = require("mongoose");

const temperatureSchema = new mongoose.Schema(
  {
    patientId: { type: String, required: true, ref: "Patient" },
    temperature: { type: Number, required: true },
    date: { type: Date, default: Date.now },
    recordedBy: { type: String, default: "Nurse Sarah" },
    hasFever: { type: Boolean, required: true },
    dayNumber: { type: Number, default: 1 },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Temperature || mongoose.model("Temperature", temperatureSchema);
