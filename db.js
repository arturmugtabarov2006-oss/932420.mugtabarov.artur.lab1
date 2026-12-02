const path = require('path');

const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync(path.join(__dirname, 'students.db'));

// Настройка журнала 
db.exec('PRAGMA journal_mode = WAL;');

// Создание таблицы
db.exec(`
  CREATE TABLE IF NOT EXISTS students (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name  TEXT NOT NULL,
    group_name TEXT,
    gpa        REAL
  );
`);

module.exports = db;