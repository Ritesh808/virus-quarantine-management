const store = require("../../lib/store");

exports.markDoctorVisit = async (req, res) => {
  try {
    const { id } = req.params;
    const { notes } = req.body;

    const patient = store.markDoctorVisited({ patientId: id, notes });
    res.status(200).json({
      success: true,
      message: "Doctor visit completed successfully.",
      patient,
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};
