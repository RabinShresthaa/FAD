import { Router } from "express";
import { isAdmin, isAuth } from "../middlewares/auth.middleware";
import { generateReport, getReports } from "../controllers/report.controller";

const router = Router();

router.get("/", isAuth, isAdmin, getReports);
router.post("/", isAuth, isAdmin, generateReport);
module.exports = router;
