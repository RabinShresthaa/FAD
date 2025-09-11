import { Router } from "express";
import { isAdmin, isAuth } from "../middlewares/auth.middleware";
import { generateReport } from "../controllers/report.controller";

const router = Router();

router.post("/", isAuth, isAdmin, generateReport);
module.exports = router;
