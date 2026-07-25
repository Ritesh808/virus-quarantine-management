import { buildState, advanceDay } from "../../lib/store";

export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json(buildState());
  }
  if (req.method === "POST") {
    advanceDay();
    return res.status(200).json(buildState());
  }
  res.status(405).json({ error: "Method not allowed" });
}
