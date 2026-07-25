const express = require("express");
const cors = require("cors");
const path = require("path");

const patientRoutes = require("./routes/patientRoutes");
const temperatureRoutes = require("./routes/temperatureRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const adminRoutes = require("./routes/adminRoutes");
const statsController = require("./controllers/statsController");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API Endpoints
app.use("/api/patients", patientRoutes);
app.use("/api/temperature", temperatureRoutes);
app.use("/api/patient", doctorRoutes);
app.use("/api/patient", adminRoutes);
app.get("/api/dashboard", statsController.getDashboardStats);

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", facility: "Virus Quarantine Facility API" });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
