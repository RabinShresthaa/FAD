import { getAllUsers } from "../controllers/user.controller";
import { isAdmin, isAuth } from "../middlewares/auth.middleware";

const express = require("express");
const router = express.Router();

router.get("/", isAuth, isAdmin, getAllUsers);

module.exports = router;
