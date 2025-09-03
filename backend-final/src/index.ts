
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import passport from "passport";
import session from "express-session";
import authRoutes from "./routes/auth";
import notesRoutes from "./routes/notes";
import "./config/passport";

console.log("Loaded ENV:", process.env.EMAIL_USER, process.env.EMAIL_PASS);
const app = express();

// app.use(cors({ origin: process.env.FRONTEND_ORIGIN, credentials: true }));
const allowedOrigins = [
  "http://localhost:5173",
  "https://assignment-mernstack.netlify.app"
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));

app.use(express.json());
app.use(session({
  secret: process.env.JWT_SECRET || "secret",
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());

app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);




const PORT = process.env.PORT || 4000;

mongoose.connect(process.env.MONGODB_URI || "")
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error("❌ MongoDB connection error:", err);
  });