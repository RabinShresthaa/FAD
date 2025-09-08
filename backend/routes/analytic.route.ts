const express = require("express");
const router = express.Router();
import { getAnalytics } from "../controllers/analytic.controller";

router.get("/", getAnalytics);

module.exports = router;
