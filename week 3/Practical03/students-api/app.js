const express = require('express');
const sql = require('mssql');

const app = express();
const port = 3001; // use a different port to avoid conflict with Books API

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database configuration – CHANGE THESE VALUES
const dbConfig = {
  user: 'booksapi_user',      
  password: 'bed1234',    
  server: 'localhost',      
  database: 'bed_db',        
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

// ---------- Routes ----------

// GET all students
app.get("/students", async (req, res) => {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const result = await connection.request().query("SELECT * FROM Students");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
});

// GET one student by ID
app.get("/students/:id", async (req, res) => {
  const studentId = parseInt(req.params.id);
  if (isNaN(studentId)) {
    return res.status(400).json({ error: "Invalid ID" });
  }

  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const result = await connection
      .request()
      .input("id", studentId)
      .query("SELECT * FROM Students WHERE student_id = @id");

    if (result.recordset.length === 0) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json(result.recordset[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
});

// POST create a new student
app.post("/students", async (req, res) => {
  const { name, address } = req.body;
  if (!name) {   // name is required, address optional
    return res.status(400).json({ error: "Name is required" });
  }

  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const insertQuery = `
      INSERT INTO Students (name, address)
      OUTPUT INSERTED.student_id, INSERTED.name, INSERTED.address
      VALUES (@name, @address)
    `;
    const result = await connection
      .request()
      .input("name", name)
      .input("address", address || null)
      .query(insertQuery);

    const newStudent = result.recordset[0];
    res.status(201).json(newStudent);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
});

// PUT update a student
app.put("/students/:id", async (req, res) => {
  const studentId = parseInt(req.params.id);
  if (isNaN(studentId)) {
    return res.status(400).json({ error: "Invalid ID" });
  }

  const { name, address } = req.body;
  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }

  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const updateQuery = `
      UPDATE Students
      SET name = @name, address = @address
      WHERE student_id = @id
    `;
    const updateResult = await connection
      .request()
      .input("id", studentId)
      .input("name", name)
      .input("address", address || null)
      .query(updateQuery);

    if (updateResult.rowsAffected[0] === 0) {
      return res.status(404).json({ error: "Student not found" });
    }

    // Fetch updated student
    const selectResult = await connection
      .request()
      .input("id", studentId)
      .query("SELECT * FROM Students WHERE student_id = @id");

    res.json(selectResult.recordset[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
});

// DELETE a student
app.delete("/students/:id", async (req, res) => {
  const studentId = parseInt(req.params.id);
  if (isNaN(studentId)) {
    return res.status(400).json({ error: "Invalid ID" });
  }

  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const result = await connection
      .request()
      .input("id", studentId)
      .query("DELETE FROM Students WHERE student_id = @id");

    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
});

// Start server
app.listen(port, () => {
  console.log(`Students API listening on port ${port}`);
});

// Graceful shutdown (optional)
process.on("SIGINT", async () => {
  console.log("Shutting down gracefully...");
  process.exit(0);
});