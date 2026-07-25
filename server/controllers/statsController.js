const store = require("../../lib/store");

exports.getDashboardStats = async (req, res) => {
  try {
    const stats = store.getDashboardStats();
    res.status(200).json({ success: true, stats });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
