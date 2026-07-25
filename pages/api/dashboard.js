import store from "../../lib/store";

export default function handler(req, res) {
  if (req.method === "GET") {
    const stats = store.getDashboardStats();
    return res.status(200).json({ success: true, stats });
  }
  res.setHeader("Allow", ["GET"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
