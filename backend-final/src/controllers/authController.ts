import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { sendEmail } from "../utils/email";

const otps: Record<string, string> = {};

// ===== Signup =====
export async function signupRequestOtp(req: Request, res: Response) {
  const { name, dob, email } = req.body;
  if (!email) return res.status(400).json({ message: "Email required" });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otps[email] = otp;

  await sendEmail(
    email,
    "Your HD Notes OTP (Signup)",
    `<p>Hello ${name || "User"},</p>
     <p>Your signup OTP is: <b>${otp}</b></p>
     <p>This code will expire in 5 minutes.</p>`
  );

  return res.json({
    message: "OTP sent to your email",
    ...(process.env.NODE_ENV === "development" ? { devOTP: otp } : {})
  });
}

export async function signupVerify(req: Request, res: Response) {
  const { name, dob, email, otp } = req.body;
  if (!email || !otp) return res.status(400).json({ message: "Email and OTP required" });

  if (otps[email] !== otp) return res.status(400).json({ message: "Invalid OTP" });

  delete otps[email];

  const user = { name, dob, email };
  const token = jwt.sign(user, process.env.JWT_SECRET || "secret", { expiresIn: "7d" });

  return res.json({ token, user });
}

// ===== Login =====
export async function loginRequestOtp(req: Request, res: Response) {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: "Email required" });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otps[email] = otp;

  await sendEmail(
    email,
    "Your HD Notes OTP (Login)",
    `<p>Your login OTP is: <b>${otp}</b></p>
     <p>This code will expire in 5 minutes.</p>`
  );

  return res.json({
    message: "OTP sent to your email",
    ...(process.env.NODE_ENV === "development" ? { devOTP: otp } : {})
  });
}

export async function loginVerify(req: Request, res: Response) {
  const { email, otp } = req.body;
  if (!email || !otp) return res.status(400).json({ message: "Email and OTP required" });

  if (otps[email] !== otp) return res.status(400).json({ message: "Invalid OTP" });

  delete otps[email];

  const user = { email };
  const token = jwt.sign(user, process.env.JWT_SECRET || "secret", { expiresIn: "7d" });

  return res.json({ token, user });
}