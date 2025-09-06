import { Request, Response } from "express";
import { generateVerificationCode } from "../utils/codeGenerator";
import { sendVerificationEmail } from "../services/email.service";

// --- Type Definitions ---
interface User {
  name: string;
  email: string;
  password: string;
  verified: boolean;
  registeredAt: Date;
  passwordResetAt?: Date;
}

interface CodeEntry {
  code: string;
  createdAt: Date;
}

// --- In-memory storage ---
let registeredUsers: Record<string, User> = {};
let verificationCodes: Record<string, CodeEntry> = {};
let resetTokens: Record<string, CodeEntry> = {};

// --- Controller Functions ---

// Register
export async function register(req: Request, res: Response) {
  const { name, email, password } = req.body;

  if (!name || !email || !password)
    return res.status(400).json({
      success: false,
      message: "Name, email, and password are required",
    });

  if (registeredUsers[email])
    return res
      .status(400)
      .json({ success: false, message: "User already exists" });

  registeredUsers[email] = {
    name,
    email,
    password,
    verified: false,
    registeredAt: new Date(),
  };

  // Send verification email
  const code = generateVerificationCode();
  verificationCodes[email] = { code, createdAt: new Date() };
  await sendVerificationEmail(email, code);

  res.json({
    success: true,
    message: "Registration successful. Check your email for verification code.",
    user: { email, verified: false },
  });
}

// Send verification code
export async function sendVerification(req: Request, res: Response) {
  const { email } = req.body;
  if (!email)
    return res.status(400).json({ success: false, message: "Email required" });

  const code = generateVerificationCode();
  verificationCodes[email] = { code, createdAt: new Date() };

  const emailSent = await sendVerificationEmail(email, code);
  if (emailSent)
    return res.json({
      success: true,
      message: "Verification code sent",
      email,
    });

  res.status(500).json({ success: false, message: "Failed to send email" });
}

// Verify email
export async function verifyEmail(req: Request, res: Response) {
  const { email, code } = req.body;
  if (!email || !code)
    return res
      .status(400)
      .json({ success: false, message: "Email and code required" });

  const stored = verificationCodes[email];
  if (!stored)
    return res.status(400).json({ success: false, message: "No code found" });
  if (stored.code !== code)
    return res.status(400).json({ success: false, message: "Invalid code" });

  // Check expiration (5 minutes)
  if ((new Date().getTime() - stored.createdAt.getTime()) / 1000 / 60 > 5) {
    delete verificationCodes[email];
    return res.status(400).json({ success: false, message: "Code expired" });
  }

  registeredUsers[email].verified = true;
  delete verificationCodes[email];

  res.json({
    success: true,
    message: "Email verified",
    token: "jwt-token-" + Date.now(),
    user: { email, verified: true },
  });
}

// Login
export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  if (!email || !password)
    return res
      .status(400)
      .json({ success: false, message: "Email and password required" });

  const user = registeredUsers[email];
  if (!user || user.password !== password)
    return res
      .status(401)
      .json({ success: false, message: "Invalid credentials" });

  if (!user.verified)
    return res.status(400).json({
      success: false,
      message: "Please verify your email",
      needsVerification: true,
    });

  res.json({
    success: true,
    message: "Login successful",
    token: "jwt-token-" + Date.now(),
    user: { email, name: user.name, verified: true },
  });
}

// Request password reset
export async function requestReset(req: Request, res: Response) {
  const { email } = req.body;
  if (!email)
    return res.status(400).json({ success: false, message: "Email required" });

  if (registeredUsers[email]) {
    const code = generateVerificationCode();
    resetTokens[email] = { code, createdAt: new Date() };
    // await sendPasswordResetEmail(email, code);
  }

  res.json({
    success: true,
    message: "If the account exists, a reset code was sent",
    email,
  });
}

// Reset password
export async function resetPassword(req: Request, res: Response) {
  const { email, code, newPassword } = req.body;
  if (!email || !code || !newPassword)
    return res.status(400).json({
      success: false,
      message: "Email, code, and new password required",
    });

  if (newPassword.length < 6)
    return res.status(400).json({
      success: false,
      message: "Password must be at least 6 characters",
    });

  const stored = resetTokens[email];
  if (!stored || stored.code !== code)
    return res
      .status(400)
      .json({ success: false, message: "Invalid or expired reset code" });

  if ((new Date().getTime() - stored.createdAt.getTime()) / 1000 / 60 > 10) {
    delete resetTokens[email];
    return res
      .status(400)
      .json({ success: false, message: "Reset code expired" });
  }

  registeredUsers[email].password = newPassword;
  registeredUsers[email].passwordResetAt = new Date();
  delete resetTokens[email];

  res.json({ success: true, message: "Password reset successful", email });
}

// Resend verification code
export async function resendVerification(req: Request, res: Response) {
  const { email } = req.body;
  if (!email)
    return res.status(400).json({ success: false, message: "Email required" });

  const code = generateVerificationCode();
  verificationCodes[email] = { code, createdAt: new Date() };

  const emailSent = await sendVerificationEmail(email, code);
  if (emailSent)
    return res.json({
      success: true,
      message: "New verification code sent",
      email,
    });

  res.status(500).json({ success: false, message: "Failed to send email" });
}
