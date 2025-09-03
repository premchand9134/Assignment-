import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { api } from "../services/api";
import Input from "../components/Input";
import Button from "../components/Button";
import { useNavigate, Link } from "react-router-dom";
export default function SignUp() {
    const [name, setName] = useState("");
    const [dob, setDob] = useState("");
    const [email, setEmail] = useState("");
    const [otpSent, setOtpSent] = useState(false);
    const [otp, setOtp] = useState("");
    const [error, setError] = useState(null);
    const [devOtp, setDevOtp] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const requestOtp = async () => {
        setError(null);
        setLoading(true);
        try {
            const res = await api.post("/auth/signup/request-otp", { name, dob, email });
            setOtpSent(true);
            if (res.data?.devOTP)
                setDevOtp(res.data.devOTP);
        }
        catch (e) {
            setError(e.response?.data?.message || "Failed to send OTP");
        }
        finally {
            setLoading(false);
        }
    };
    const verify = async () => {
        setError(null);
        setLoading(true);
        try {
            const res = await api.post("/auth/signup/verify", { name, dob, email, otp });
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));
            navigate("/dashboard");
        }
        catch (e) {
            setError(e.response?.data?.message || "Verification failed");
        }
        finally {
            setLoading(false);
        }
    };
    const googleHref = (import.meta.env.VITE_API_URL || "http://localhost:4000/api") + "/auth/google";
    return (_jsx("div", { className: "min-h-screen flex items-center justify-center p-4", children: _jsxs("div", { className: "w-full max-w-sm bg-white rounded-2xl shadow-sm p-6", children: [_jsx("h1", { className: "text-2xl font-semibold mb-1", children: "Sign up" }), _jsx("p", { className: "text-xs text-gray-500 mb-4", children: "Sign up to enjoy HD Notes" }), !otpSent ? (_jsxs("div", { className: "space-y-3", children: [_jsx(Input, { label: "Your Name", value: name, onChange: (e) => setName(e.target.value) }), _jsx(Input, { label: "Date of Birth", type: "date", value: dob, onChange: (e) => setDob(e.target.value) }), _jsx(Input, { label: "Email", type: "email", value: email, onChange: (e) => setEmail(e.target.value) }), error && _jsx("div", { className: "text-sm text-red-600", children: error }), _jsx(Button, { onClick: requestOtp, disabled: loading, children: loading ? "Sending..." : "Get OTP" }), _jsxs("div", { className: "my-3 flex items-center gap-2", children: [_jsx("div", { className: "h-px bg-gray-200 flex-1" }), _jsx("div", { className: "text-xs text-gray-400", children: "or" }), _jsx("div", { className: "h-px bg-gray-200 flex-1" })] }), _jsx("a", { href: googleHref, className: "block", children: _jsx("button", { className: "w-full rounded-xl px-4 py-3 font-medium border border-gray-200 bg-white hover:bg-gray-50 transition", children: "Continue with Google" }) }), _jsxs("div", { className: "text-xs text-center text-gray-500", children: ["Already have an account? ", _jsx(Link, { to: "/signin", className: "text-blue-600", children: "Sign in" })] }), devOtp && _jsxs("div", { className: "text-xs text-gray-500", children: ["Dev OTP: ", _jsx("span", { className: "font-mono", children: devOtp })] })] })) : (_jsxs("div", { className: "space-y-3", children: [_jsx(Input, { label: "Email", type: "email", value: email, disabled: true }), _jsx(Input, { label: "OTP", value: otp, onChange: (e) => setOtp(e.target.value) }), error && _jsx("div", { className: "text-sm text-red-600", children: error }), _jsx(Button, { onClick: verify, disabled: loading, children: loading ? "Verifying..." : "Verify & Continue" })] }))] }) }));
}
