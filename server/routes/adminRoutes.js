const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");

router.put("/:id/discharge", adminController.dischargePatient);
router.put("/:id/deceased", adminController.markDeceased);

module.exports = router;
