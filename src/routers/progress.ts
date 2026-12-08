import { Router, Request, Response } from "express";
import db from "../db";

const router = Router();

// GET: Получить прогресс пользователя
router.get("/:userId", (req: Request, res: Response) => {
  const { userId } = req.params;
  const stmt = db.prepare("SELECT snapshot FROM progress WHERE user_id = ?");
  const row = stmt.get(userId) as { snapshot: string } | undefined;

  if (!row) {
    return res.status(404).json({ message: "Progress not found" });
  }

  try {
    const snapshot = JSON.parse(row.snapshot);
    res.json(snapshot);
  } catch (error) {
    res.status(500).json({ message: "Error parsing snapshot" });
  }
});

// PUT: Сохранить или обновить прогресс
router.put("/:userId", (req: Request, res: Response) => {
  const { userId } = req.params;
  const snapshot = req.body;

  if (!snapshot) {
    return res.status(400).json({ message: "Snapshot is required" });
  }

  const stmt = db.prepare(`
    INSERT INTO progress (user_id, snapshot, updated_at)
    VALUES (?, ?, ?)
    ON CONFLICT(user_id) DO UPDATE SET
      snapshot = excluded.snapshot,
      updated_at = excluded.updated_at
  `);

  stmt.run(userId, JSON.stringify(snapshot), Date.now());
  res.status(200).json({ message: "Progress saved" });
});

// DELETE: Сбросить прогресс
router.delete("/:userId", (req: Request, res: Response) => {
  const { userId } = req.params;
  const stmt = db.prepare("DELETE FROM progress WHERE user_id = ?");
  stmt.run(userId);
  res.status(204).send();
});

export default router;
