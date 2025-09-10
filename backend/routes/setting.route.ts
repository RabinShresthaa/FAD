import { updateGeneral } from "../controllers/setting.controller";
import { isAdmin, isAuth } from "../middlewares/auth.middleware";

const express = require("express");
const router = express.Router();

router.patch("/general", isAuth, isAdmin, updateGeneral);

module.exports = router;
