import store from "../../lib/store";

export default function handler(req, res) {
  if (req.method === "GET") {
    const { search } = req.query;
    const patients = store.getPatientList(search || "");
    return res.status(200).json({ success: true, count: patients.length, patients });
  } else if (req.method === "POST") {
    try {
      const { name, age, gender, roomNo } = req.body;
      const patient = store.addPatient({ name, age, gender, roomNo });
      return res.status(201).json({ success: true, patient });
    } catch (err) {
      return res.status(400).json({ success: false, error: err.message });
    }
  }
  res.setHeader("Allow", ["GET", "POST"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
