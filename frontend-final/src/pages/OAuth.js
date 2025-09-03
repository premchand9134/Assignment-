import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
export default function OAuth() {
    const navigate = useNavigate();
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const token = params.get("token");
        const name = params.get("name");
        const email = params.get("email");
        if (token) {
            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify({ name, email }));
            navigate("/dashboard", { replace: true });
        }
        else {
            navigate("/signin", { replace: true });
        }
    }, [navigate]);
    return _jsx("div", { className: "min-h-screen flex items-center justify-center", children: "Signing you in\u2026" });
}
