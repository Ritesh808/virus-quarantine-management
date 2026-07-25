const express = require("express");
const router = express.Router();
const temperatureController = require("../controllers/temperatureController");

router.post("/", temperatureController.recordTemperature);

module.exports = router;
