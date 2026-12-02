const db = require('./db');

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const GPA_MIN = 0;
const GPA_MAX = 5;

function parseGpa(value) {
  if (value === undefined || value === null || value === '') return null;
  const num = Number(value);
  if (!Number.isFinite(num)) throw new HttpError(400, 'gpa must be a number');
  if (num < GPA_MIN || num > GPA_MAX) {
    throw new HttpError(400, `gpa must be in range [${GPA_MIN}, ${GPA_MAX}]`);
  }
  return num;
}

function requireFullName(value) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new HttpError(400, 'full_name is required and must be a non-empty string');
  }
  return value.trim();
}

const toPublic = (row) => ({
  full_name: row.full_name,
  group: row.group_name,
  gpa: row.gpa,
});

const toFull = (row) => ({ id: row.id, ...toPublic(row) });

const findById = (id) =>
  db.prepare('SELECT * FROM students WHERE id = ?').get(id);

function getStudents({ q } = {}) {
  let sql = 'SELECT * FROM students';
  const params = [];

  if (typeof q === 'string' && q.trim() !== '') {
    sql += ' WHERE full_name LIKE ?';
    params.push(`%${q.trim()}%`);
  }
  sql += ' ORDER BY gpa DESC';

  return db.prepare(sql).all(...params).map(toPublic);
}

function getStudentById(id) {
  const row = findById(id);
  if (!row) throw new HttpError(404, 'Student not found');
  return toPublic(row);
}

function createStudent(body = {}) {
  const full_name = requireFullName(body.full_name);
  const gpa = parseGpa(body.gpa);
  const group_name = body.group ?? null;

  const info = db
    .prepare('INSERT INTO students (full_name, group_name, gpa) VALUES (?, ?, ?)')
    .run(full_name, group_name, gpa);

  return toFull(findById(info.lastInsertRowid));
}

function updateStudent(id, body = {}) {
  const existing = findById(id);
  if (!existing) throw new HttpError(404, 'Student not found');

  const full_name = body.full_name !== undefined
    ? requireFullName(body.full_name)
    : existing.full_name;

  const group_name = body.group !== undefined
    ? body.group
    : existing.group_name;

  const gpa = body.gpa !== undefined
    ? parseGpa(body.gpa)
    : existing.gpa;

  db.prepare(
    'UPDATE students SET full_name = ?, group_name = ?, gpa = ? WHERE id = ?'
  ).run(full_name, group_name, gpa, id);

  return toFull(findById(id));
}


function deleteStudent(id) {
  const info = db.prepare('DELETE FROM students WHERE id = ?').run(id);
  if (info.changes === 0) throw new HttpError(404, 'Student not found');
}

module.exports = {
  HttpError,
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};