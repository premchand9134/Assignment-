import { Router, Request, Response } from "express";
import jwt from "jsonwebtoken";

type Note = { _id: string; text: string; email: string };
const notes: Note[] = [];

const router = Router();

function auth(req: Request, res: Response, next: any) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token" });

  const token = authHeader.split(" ")[1];
  try {
    const user = jwt.verify(token, process.env.JWT_SECRET || "secret") as any;
    (req as any).user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

router.get("/", auth, (req: Request, res: Response) => {
  const user = (req as any).user;
  res.json(notes.filter((n) => n.email === user.email));
});

router.post("/", auth, (req: Request, res: Response) => {
  const user = (req as any).user;
  const note: Note = { _id: Date.now().toString(), text: req.body.text, email: user.email };
  notes.unshift(note);
  res.json(note);
});

router.delete("/:id", auth, (req: Request, res: Response) => {
  const user = (req as any).user;
  const idx = notes.findIndex((n) => n._id === req.params.id && n.email === user.email);
  if (idx === -1) return res.status(404).json({ message: "Note not found" });
  notes.splice(idx, 1);
  res.json({ message: "Deleted" });
});

export default router;