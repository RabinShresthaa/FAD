const express = require("express");
const router = express.Router();
import {
  register,
  requestReset,
  login,
  resendVerification,
  resetPassword,
  sendVerification,
  verifyEmail,
} from "../controllers/auth.controller";

router.post("/register", register);
router.post("/send-verification", sendVerification);
router.post("/verify-email", verifyEmail);
router.post("/login", login);
router.post("/request-reset", requestReset);
router.post("/reset-password", resetPassword);
router.post("/resend-verification", resendVerification);

module.exports = router;
