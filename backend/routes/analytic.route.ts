const express = require("express");
const router = express.Router();
import {
  getAnalytics,
  getDashboardAnalytics,
  getTransactionAnalytics,
  getUserAnalytics,
} from "../controllers/analytic.controller";

router.get("/dashboard", getDashboardAnalytics);
router.get("/user", getUserAnalytics);
router.get("/transaction/", getTransactionAnalytics);
router.get("/:timeframe", getAnalytics);

module.exports = router;
