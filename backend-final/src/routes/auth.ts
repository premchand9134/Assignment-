import { Router } from "express";
import passport from "passport";
import { signupRequestOtp, signupVerify, loginRequestOtp, loginVerify } from "../controllers/authController";

const router = Router();

router.post("/signup/request-otp", signupRequestOtp);
router.post("/signup/verify", signupVerify);
router.post("/login/request-otp", loginRequestOtp);
router.post("/login/verify", loginVerify);

router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: "/" }),
  (req, res) => {
    const data = req.user as any;
    const { token, user } = data;
    const redirectUrl = `${process.env.FRONTEND_ORIGIN}/oauth?token=${token}&name=${encodeURIComponent(
      user.name
    )}&email=${encodeURIComponent(user.email)}`;
    res.redirect(redirectUrl);
  }
);

export default router;