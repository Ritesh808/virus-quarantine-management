import store from "../../lib/store";

export default function handler(req, res) {
  if (req.method === "POST") {
    try {
      const { patientId, temperature, recordedBy } = req.body;
      const result = store.recordTemperature({ patientId, temperature, recordedBy });
      return res.status(200).json({ success: true, ...result });
    } catch (err) {
      return res.status(400).json({ success: false, error: err.message });
    }
  }
  res.setHeader("Allow", ["POST"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
