const store = require("../../lib/store");

exports.getPatients = async (req, res) => {
  try {
    const { search } = req.query;
    const patients = store.getPatientList(search || "");
    res.status(200).json({ success: true, count: patients.length, patients });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getPatientById = async (req, res) => {
  try {
    const patient = store.getPatientDetails(req.params.id);
    if (!patient) {
      return res.status(404).json({ success: false, error: "Patient not found" });
    }
    res.status(200).json({ success: true, patient });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.createPatient = async (req, res) => {
  try {
    const { name, age, gender, roomNo } = req.body;
    if (!name || !age || !roomNo) {
      return res.status(400).json({ success: false, error: "Name, Age, and Room Number are required." });
    }
    const patient = store.addPatient({ name, age, gender, roomNo });
    res.status(201).json({ success: true, patient });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};
