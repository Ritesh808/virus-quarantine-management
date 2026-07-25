import { dischargePatient, buildState } from "../../lib/store";

export default function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { patientId } = req.body;
  try {
    dischargePatient(Number(patientId));
    return res.status(200).json(buildState());
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}
