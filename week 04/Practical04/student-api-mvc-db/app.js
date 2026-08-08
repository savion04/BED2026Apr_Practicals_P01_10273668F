const express = require('express');
const sql = require('mssql');

const app = express();
const port = 3001; // use a different port to avoid conflict with Books API

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
 
// Routes for students
app.get("/students", studentController.getAllStudents);
app.get("/students/:id", validateStudentId, studentController.getStudentById);
app.post("/students", validateStudent, studentController.createStudent);
app.put("/students/:id", validateStudentId, validateStudent, studentController.updateStudent);
app.delete("/students/:id", validateStudentId, studentController.deleteStudent);
 
// Start server
app.listen(port, () => {
  console.log(`Students API running on port ${port}`);
});
 
// Graceful shutdown
process.on("SIGINT", async () => {
  console.log("Server is gracefully shutting down");
  await sql.close();
  console.log("Database connections closed");
  process.exit(0);
});