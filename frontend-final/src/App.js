import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
    return (_jsx("div", { className: "min-h-screen", children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(Navigate, { to: "/signup" }) }), _jsx(Route, { path: "/signup", element: _jsx(SignUp, {}) }), _jsx(Route, { path: "/signin", element: _jsx(SignIn, {}) }), _jsx(Route, { path: "/dashboard", element: isAuthed() ? _jsx(Dashboard, {}) : _jsx(Navigate, { to: "/signin" }) }), _jsx(Route, { path: "/oauth", element: _jsx(OAuth, {}) }), _jsx(Route, { path: "*", element: _jsxs("div", { className: "p-6", children: ["Not found. ", _jsx(Link, { to: "/signup", className: "text-blue-600", children: "Go home" })] }) })] }) }));
}
