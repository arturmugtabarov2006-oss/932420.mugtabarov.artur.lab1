const db = require('./db');

const already = db.prepare('SELECT COUNT(*) AS c FROM students').get().c;
if (already > 0) {
  console.log(`В таблице уже ${already} записей, seed пропущен.`);
  process.exit(0);
}

const rows = [
  ['Ivan Petrov',     'IS-21', 4.5],
  ['Ivan Sidorov',    'IS-22', 3.8],
  ['Anna Ivanova',    'IS-21', 4.9],
  ['Petr Smirnov',    'IS-23', 3.2],
  ['Maria Ivanova','IS-22', null],
];

const insert = db.prepare(
  'INSERT INTO students (full_name, group_name, gpa) VALUES (?, ?, ?)'
);
const insertMany = db.transaction((items) => {
  for (const r of items) insert.run(...r);
});

insertMany(rows);
console.log(`Добавлено ${rows.length} студентов.`);