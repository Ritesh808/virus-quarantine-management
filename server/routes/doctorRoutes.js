const express = require("express");
const router = express.Router();
const doctorController = require("../controllers/doctorController");

router.put("/:id/visit", doctorController.markDoctorVisit);

module.exports = router;
