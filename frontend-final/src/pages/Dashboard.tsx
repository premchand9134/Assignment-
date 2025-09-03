import { useEffect, useState } from "react";
import { api } from "../services/api";
import Button from "../components/Button";
import Input from "../components/Input";
import { useNavigate } from "react-router-dom";

type Note = { _id: string; text: string };

export default function Dashboard() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [text, setText] = useState("");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  async function load() {
    try {
      const res = await api.get("/notes");
      setNotes(res.data);
    } catch (err) {
      console.error("Failed to load notes", err);
    }
  }

  useEffect(() => { load(); }, []);

  async function addNote() {
    if (!text.trim()) return;
    try {
      const res = await api.post("/notes", { text });
      setNotes([res.data, ...notes]);
      setText("");
    } catch (err) { console.error("Failed to add note", err); }
  }

  async function del(id: string) {
    try {
      await api.delete(`/notes/${id}`);
      setNotes(notes.filter((n) => n._id !== id));
    } catch (err) { console.error("Failed to delete note", err); }
  }

  function signOut() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/signin");
  }

  return (
    <div className="min-h-screen flex items-start justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="animate-spin h-5 w-5 border-2 border-blue-500 rounded-full border-t-transparent" />
            <div className="font-semibold">Dashboard</div>
          </div>
          <button onClick={signOut} className="text-sm text-blue-600 hover:underline">Sign Out</button>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
          <div className="text-sm">Welcome, <span className="font-semibold">{user?.name || "User"}</span>!</div>
          <div className="text-xs text-gray-500">Email: {user?.email}</div>
        </div>

        <div className="flex gap-2 mb-3">
          <Input placeholder="Type a note..." value={text} onChange={(e)=>setText(e.target.value)} />
          <Button onClick={addNote}>Add</Button>
        </div>

        <div className="space-y-3">
          <div className="text-sm text-gray-600">Notes</div>
          {notes.map(n => (
            <div key={n._id} className="flex items-center justify-between bg-white rounded-xl p-3 shadow-sm">
              <div className="text-sm">{n.text}</div>
              <button onClick={()=>del(n._id)} title="Delete" className="text-gray-500 hover:text-red-600">🗑️</button>
            </div>
          ))}
          {notes.length === 0 && <div className="text-xs text-gray-500">No notes yet.</div>}
        </div>
      </div>
    </div>
  );
}
