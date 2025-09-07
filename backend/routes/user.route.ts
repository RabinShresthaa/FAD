import { getAllUsers } from "../controllers/user.controller";

const express = require("express");
const router = express.Router();

router.get("/", getAllUsers);

module.exports = router;
