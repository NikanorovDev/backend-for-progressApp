import db from "./src/db";

console.log("Содержимое таблицы progress:\n");

const rows = db
  .prepare("SELECT user_id, length(snapshot) as size, updated_at FROM progress")
  .all();

if (rows.length === 0) {
  console.log("Таблица пуста. Данные еще не сохранялись.");
} else {
  console.log(`Найдено записей: ${rows.length}\n`);
  rows.forEach((row: any, index: number) => {
    const date = new Date(row.updated_at).toLocaleString("ru-RU");
    console.log(`[${index + 1}] Пользователь: ${row.user_id}`);
    console.log(`    Размер данных: ${row.size} байт`);
    console.log(`    Обновлено: ${date}`);
    console.log("");
  });
}
