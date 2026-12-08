import express from "express";
import cors from "cors";
import progressRouter from "../src/routers/progress";

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors()); // Разрешаем запросы с фронтенда
app.use(express.json({ limit: "5mb" })); // Парсим JSON

// Роуты
app.use("/api/progress", progressRouter);

app.listen(PORT, () => {
  console.log(`🚀 Backend is running on http://localhost:${PORT}`);
});
