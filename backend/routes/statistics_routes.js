const express = require("express");
const router = express.Router();
const statisticsController = require("../controllers/statistics_controller");

router.get("/statistics", statisticsController.getStatistics);

module.exports = router;