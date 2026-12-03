const express = require('express');
const path = require('path');
const students = require('./students');
const { HttpError } = students;

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function parseId(req) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(404, 'Student not found');
  }
  return id;
}


app.get('/api/students', (req, res) => {
  res.json(students.getStudents({ q: req.query.q }));
});

app.get('/api/students/:id', (req, res) => {
  res.json(students.getStudentById(parseId(req)));
});


app.post('/api/students', (req, res) => {
  res.status(201).json(students.createStudent(req.body));
});


app.put('/api/students/:id', (req, res) => {
  res.json(students.updateStudent(parseId(req), req.body));
});


app.delete('/api/students/:id', (req, res) => {
  students.deleteStudent(parseId(req));
  res.status(204).end();
});


app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});


app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ error: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`API: http://localhost:${PORT}`);
  console.log(`API: http://localhost:${PORT}/api/students`);
  console.log(`API: http://localhost:${PORT}/api/students?q=Ivan`); 
  console.log(`API:http://localhost:${PORT}/api/students/1`);
});