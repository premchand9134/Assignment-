# Notes App (MERN + TypeScript)

A full-stack **Notes Application** built with the MERN stack (MongoDB, Express, React, Node.js) and TypeScript.  
It includes OTP authentication via email, Google OAuth (optional), and CRUD for notes.

---

## 🚀 Features
- User Sign Up & Sign In with OTP (via email)
- Google OAuth login (optional)
- Secure JWT-based authentication
- Create, Edit, Delete notes
- Responsive UI (based on Figma design)
- TypeScript on both frontend and backend

---

## 🛠️ Tech Stack
- **Frontend**: React + TypeScript + Vite + TailwindCSS
- **Backend**: Node.js + Express + MongoDB + TypeScript
- **Auth**: JWT, Passport.js, OTP via Nodemailer
- **Database**: MongoDB Atlas

---

## ⚙️ Setup Instructions

### 1. Clone repo & install dependencies
```bash
git clone <your-repo-url>
cd assignment/backend-final
npm install

cd ../frontend-final
npm install
```

### 2. Configure Environment Variables
Create a `.env` file inside `backend-final/`:

```env
# MongoDB
MONGODB_URI=your_mongodb_uri

# JWT
JWT_SECRET=supersecretjwt

# Server
PORT=4000
FRONTEND_ORIGIN=http://localhost:5173
SERVER_ORIGIN=http://localhost:4000

# Email (for OTPs)
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM="Notes <your_gmail@gmail.com>"

# Google OAuth (optional)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

### 3. Run Backend
```bash
cd backend-final
npm run dev
```
Backend runs on `http://localhost:4000`.

### 4. Run Frontend
```bash
cd frontend-final
npm run dev
```
Frontend runs on `http://localhost:5173`.

---

## 📝 How I built this
1. **Frontend (React + TS + Vite + Tailwind)**  
   - Built Sign Up, Sign In (OTP), Dashboard pages from Figma design.  
   - Integrated with backend APIs for auth & notes.  

2. **Backend (Node + Express + MongoDB + TS)**  
   - Added MongoDB models for User and Notes.  
   - Implemented OTP login system using Nodemailer.  
   - Secured routes with JWT middleware.  
   - Added Google OAuth strategy (Passport.js).  

3. **Integration**  
   - Connected frontend forms to backend APIs.  
   - Tested end-to-end flow (sign up → OTP → login → dashboard → create/edit/delete notes).  

---

## 📌 Notes
- Make sure MongoDB Atlas is running and URI is correct.  
- For Gmail OTP, enable **App Passwords** in Google Account.  
- Use Mailtrap (sandbox) if you don’t want to send real emails.  

---

## ✅ Ready!
Now visit `http://localhost:5173` and try signing up 🎉

