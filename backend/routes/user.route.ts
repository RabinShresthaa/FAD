import { getAllUsers, getUser } from "../controllers/user.controller";
import { isAdmin, isAuth } from "../middlewares/auth.middleware";

const express = require("express");
const router = express.Router();

router.get("/", isAuth, getUser);
router.get("/all", isAuth, isAdmin, getAllUsers);

module.exports = router;
