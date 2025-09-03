// import passport from "passport";
// import { Strategy as GoogleStrategy } from "passport-google-oauth20";
// import jwt from "jsonwebtoken";

// passport.use(new GoogleStrategy({
//   clientID: process.env.GOOGLE_CLIENT_ID || "",
//   clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
//   callbackURL: `${process.env.SERVER_ORIGIN}/api/auth/google/callback`
// }, async (_accessToken, _refreshToken, profile, done) => {
//   try {
//     const user = {
//       name: profile.displayName,
//       email: profile.emails?.[0].value || ""
//     };
//     const token = jwt.sign(user, process.env.JWT_SECRET || "secret", { expiresIn: "7d" });
//     return done(null, { token, user });
//   } catch (err) {
//     return done(err, undefined);
//   }
// }));

import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import jwt from "jsonwebtoken";

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: `${process.env.SERVER_ORIGIN}/api/auth/google/callback`
  }, async (_accessToken, _refreshToken, profile, done) => {
    try {
      const user = {
        name: profile.displayName,
        email: profile.emails?.[0].value || ""
      };
      const token = jwt.sign(user, process.env.JWT_SECRET || "secret", { expiresIn: "7d" });
      return done(null, { token, user });
    } catch (err) {
      return done(err, undefined);
    }
  }));
} else {
  console.log("⚠️ Google OAuth not configured — skipping Google strategy.");
}
