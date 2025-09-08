const express = require("express");
const router = express.Router();
import {
  getAnalytics,
  getUserAnalytics,
} from "../controllers/analytic.controller";

router.get("/", getAnalytics);
router.get("/user", getUserAnalytics);

module.exports = router;
