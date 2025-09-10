import { getAllPayments } from "../controllers/payment.controller";
import { isAdmin, isAuth } from "../middlewares/auth.middleware";

const express = require("express");
const router = express.Router();

router.get("/", isAuth, isAdmin, getAllPayments);

module.exports = router;
