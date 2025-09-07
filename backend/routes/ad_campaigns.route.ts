const express = require("express");
const router = express.Router();
import {
  createAd,
  deleteAd,
  getAllAds,
  updateAd,
  updateAdStatus,
} from "../controllers/ad_campaigns.controller";
import { upload } from "../middlewares/upload.middleware";

router.get("/", getAllAds);
router.post("/create", upload.single("file"), createAd);
router.patch("/:id", upload.single("file"), updateAd);
router.patch("/:id/status", updateAdStatus);
router.delete("/:id", deleteAd);

module.exports = router;
