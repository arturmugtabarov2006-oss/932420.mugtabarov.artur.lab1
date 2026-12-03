const db = require('./db');

// На всякий случай очищаем таблицу, чтобы не было дублей
db.exec('DELETE FROM students;');

const rows = [
  ['Ivan Petrov',     'IS-21', 4.5],
  ['Ivan Sidorov',    'IS-22', 3.8],
  ['Anna Ivanova',    'IS-21', 4.9],
  ['Petr Smirnov',    'IS-23', 3.2],
  ['Maria Kuznetsova','IS-22', null],
];

const insert = db.prepare(
  'INSERT INTO students (full_name, group_name, gpa) VALUES (?, ?, ?)'
);

for (const row of rows) {
  insert.run(...row);
}

console.log(`✅ Успешно добавлено ${rows.length} студентов в базу!`);