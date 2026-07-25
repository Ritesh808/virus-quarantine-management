import { markVisited, buildState } from "../../lib/store";

export default function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { patientId, notes } = req.body;
  try {
    markVisited(Number(patientId), notes);
    return res.status(200).json(buildState());
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}
