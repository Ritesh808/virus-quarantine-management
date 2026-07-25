const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
  {
    patientId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, enum: ["Male", "Female", "Other"], default: "Male" },
    roomNo: { type: Number, required: true, min: 1, max: 74 },
    admittedOn: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ["Pending Temperature", "Doctor Pending", "Ready For Discharge", "Discharged", "Deceased"],
      default: "Pending Temperature",
    },
    noFeverDays: { type: Number, default: 0 },
    discharged: { type: Boolean, default: false },
    doctorVisitedToday: { type: Boolean, default: false },
    temperatureRecordedToday: { type: Boolean, default: false },
    todayTemperature: { type: Number, default: null },
    lastFeverDate: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Patient || mongoose.model("Patient", patientSchema);
