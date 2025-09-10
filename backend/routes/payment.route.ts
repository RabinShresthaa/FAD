import { getAllPayments } from "../controllers/payment.controller";

const express = require("express");
const router = express.Router();

router.get("/", getAllPayments);

module.exports = router;
