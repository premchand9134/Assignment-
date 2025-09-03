import { Routes, Route, Navigate, Link } from "react-router-dom";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import Dashboard from "./pages/Dashboard";
import OAuth from "./pages/OAuth";

function isAuthed() {
  console.log("Checking auth, token:", localStorage.getItem("token"));
  
  return !!localStorage.getItem("token");
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<Navigate to="/signup" />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/dashboard" element={isAuthed() ? <Dashboard /> : <Navigate to="/signin" />} />
        <Route path="/oauth" element={<OAuth />} />
        <Route path="*" element={<div className="p-6">Not found. <Link to="/signup" className="text-blue-600">Go home</Link></div>} />
      </Routes>
    </div>
  );
}
