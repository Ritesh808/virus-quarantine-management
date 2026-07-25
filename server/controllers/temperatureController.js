const store = require("../../lib/store");

exports.recordTemperature = async (req, res) => {
  try {
    const { patientId, temperature, recordedBy } = req.body;
    if (!patientId || temperature === undefined) {
      return res.status(400).json({ success: false, error: "patientId and temperature are required." });
    }

    const result = store.recordTemperature({ patientId, temperature, recordedBy });
    res.status(200).json({
      success: true,
      message: result.log.hasFever
        ? "Temperature recorded. Fever detected — reset no fever days counter."
        : "Temperature recorded. Normal temp — incremented no fever days counter.",
      patient: result.patient,
      log: result.log,
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};
