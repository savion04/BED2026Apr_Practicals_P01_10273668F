const sql = require("mssql");
const dbConfig = require("../dbConfig");
 
// Get all students
async function getAllStudents() {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const result = await connection.request().query("SELECT * FROM Students");
    return result.recordset;
  } catch (error) {
    console.error("Database error:", error);
    throw error;
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error("Error closing connection:", err);
      }
    }
  }
}
 
// Get student by ID
async function getStudentById(id) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input("id", id);
    const result = await request.query(
      "SELECT * FROM Students WHERE student_id = @id"
    );
 
    if (result.recordset.length === 0) {
      return null; // Student not found
    }
 
    return result.recordset[0];
  } catch (error) {
    console.error("Database error:", error);
    throw error;
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error("Error closing connection:", err);
      }
    }
  }
}
 
// Create new student
async function createStudent(studentData) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const query = `
      INSERT INTO Students (name, address)
      OUTPUT INSERTED.student_id, INSERTED.name, INSERTED.address
      VALUES (@name, @address)
    `;
    const request = connection.request();
    request.input("name", studentData.name);
    request.input("address", studentData.address || null);
    const result = await request.query(query);
 
    return result.recordset[0];
  } catch (error) {
    console.error("Database error:", error);
    throw error;
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error("Error closing connection:", err);
      }
    }
  }
}
 
// Update student
async function updateStudent(id, studentData) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const updateQuery = `
      UPDATE Students
      SET name = @name, address = @address
      WHERE student_id = @id
    `;
    const request = connection.request();
    request.input("id", id);
    request.input("name", studentData.name);
    request.input("address", studentData.address || null);
    const result = await request.query(updateQuery);
 
    if (result.rowsAffected[0] === 0) {
      return null; // Student not found
    }
 
    return await getStudentById(id);
  } catch (error) {
    console.error("Database error:", error);
    throw error;
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error("Error closing connection:", err);
      }
    }
  }
}
 
// Delete student
async function deleteStudent(id) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input("id", id);
    const result = await request.query(
      "DELETE FROM Students WHERE student_id = @id"
    );
 
    return result.rowsAffected[0] > 0; // Returns true if deleted, false if not found
  } catch (error) {
    console.error("Database error:", error);
    throw error;
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error("Error closing connection:", err);
      }
    }
  }
}
 
module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};