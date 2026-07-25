import { updateTotalCapacity } from "../../lib/store";

export default function handler(req, res) {
  if (req.method === "POST") {
    try {
      const { totalRooms } = req.body;
      const updatedCapacity = updateTotalCapacity(totalRooms);
      return res.status(200).json({ success: true, totalRooms: updatedCapacity });
    } catch (err) {
      return res.status(400).json({ success: false, error: err.message });
    }
  }

  res.setHeader("Allow", ["POST"]);
  return res.status(405).json({ success: false, error: `Method ${req.method} Not Allowed` });
}
