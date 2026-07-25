const store = require("../../lib/store");

exports.dischargePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const patient = store.dischargePatient(id);
    res.status(200).json({
      success: true,
      message: `Patient ${patient.name} (Room ${patient.roomNo}) has been discharged. Room is now available.`,
      patient,
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

exports.markDeceased = async (req, res) => {
  try {
    const { id } = req.params;
    const patient = store.markDeceased(id);
    res.status(200).json({
      success: true,
      message: `Patient ${patient.name} recorded as deceased. Room ${patient.roomNo} freed up.`,
      patient,
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};
