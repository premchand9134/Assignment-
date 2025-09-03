import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function Input({ label, ...props }) {
    return (_jsxs("div", { className: "space-y-1", children: [label && _jsx("div", { className: "text-xs text-gray-500", children: label }), _jsx("input", { ...props, className: `w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 ${props.className || ""}` })] }));
}
