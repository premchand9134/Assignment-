import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { api } from "../services/api";
import Button from "../components/Button";
import Input from "../components/Input";
import { useNavigate } from "react-router-dom";
export default function Dashboard() {
    const [notes, setNotes] = useState([]);
    const [text, setText] = useState("");
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    async function load() {
        try {
            const res = await api.get("/notes");
            setNotes(res.data);
        }
        catch (err) {
            console.error("Failed to load notes", err);
        }
    }
    useEffect(() => { load(); }, []);
    async function addNote() {
        if (!text.trim())
            return;
        try {
            const res = await api.post("/notes", { text });
            setNotes([res.data, ...notes]);
            setText("");
        }
        catch (err) {
            console.error("Failed to add note", err);
        }
    }
    async function del(id) {
        try {
            await api.delete(`/notes/${id}`);
            setNotes(notes.filter((n) => n._id !== id));
        }
        catch (err) {
            console.error("Failed to delete note", err);
        }
    }
    function signOut() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/signin");
    }
    return (_jsx("div", { className: "min-h-screen flex items-start justify-center p-4", children: _jsxs("div", { className: "w-full max-w-sm", children: [_jsxs("div", { className: "flex items-center justify-between mb-4", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("div", { className: "animate-spin h-5 w-5 border-2 border-blue-500 rounded-full border-t-transparent" }), _jsx("div", { className: "font-semibold", children: "Dashboard" })] }), _jsx("button", { onClick: signOut, className: "text-sm text-blue-600 hover:underline", children: "Sign Out" })] }), _jsxs("div", { className: "bg-white rounded-xl p-4 shadow-sm mb-4", children: [_jsxs("div", { className: "text-sm", children: ["Welcome, ", _jsx("span", { className: "font-semibold", children: user?.name || "User" }), "!"] }), _jsxs("div", { className: "text-xs text-gray-500", children: ["Email: ", user?.email] })] }), _jsxs("div", { className: "flex gap-2 mb-3", children: [_jsx(Input, { placeholder: "Type a note...", value: text, onChange: (e) => setText(e.target.value) }), _jsx(Button, { onClick: addNote, children: "Add" })] }), _jsxs("div", { className: "space-y-3", children: [_jsx("div", { className: "text-sm text-gray-600", children: "Notes" }), notes.map(n => (_jsxs("div", { className: "flex items-center justify-between bg-white rounded-xl p-3 shadow-sm", children: [_jsx("div", { className: "text-sm", children: n.text }), _jsx("button", { onClick: () => del(n._id), title: "Delete", className: "text-gray-500 hover:text-red-600", children: "\uD83D\uDDD1\uFE0F" })] }, n._id))), notes.length === 0 && _jsx("div", { className: "text-xs text-gray-500", children: "No notes yet." })] })] }) }));
}
