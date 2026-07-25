import store from "../../../../lib/store";

export default function handler(req, res) {
  const { id } = req.query;
  if (req.method === "PUT" || req.method === "POST") {
    try {
      const { notes } = req.body || {};
      const patient = store.markDoctorVisited({ patientId: id, notes });
      return res.status(200).json({ success: true, patient });
    } catch (err) {
      return res.status(400).json({ success: false, error: err.message });
    }
  }
  res.setHeader("Allow", ["PUT", "POST"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
