import { jsx as _jsx } from "react/jsx-runtime";
export default function Button(props) {
    return _jsx("button", { ...props, className: `w-full rounded-xl px-4 py-3 font-medium text-white bg-blue-500 hover:bg-blue-600 transition ${props.className || ""}` });
}
