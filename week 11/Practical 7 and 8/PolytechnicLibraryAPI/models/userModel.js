const { sql, getConnection } = require('../config/db');

// Find a user by username - used during login and to check for duplicates
async function getUserByUsername(username) {
  const pool = await getConnection();
  const result = await pool.request()
    .input('username', sql.VarChar, username)
    .query('SELECT * FROM Users WHERE username = @username');

  return result.recordset[0]; // undefined if not found
}

// Insert a new user with an already-hashed password
async function createUser(username, hashedPassword, role) {
  const pool = await getConnection();
  const result = await pool.request()
    .input('username', sql.VarChar, username)
    .input('passwordHash', sql.VarChar, hashedPassword)
    .input('role', sql.VarChar, role)
    .query(`INSERT INTO Users (username, passwordHash, role)
            OUTPUT INSERTED.user_id, INSERTED.username, INSERTED.role
            VALUES (@username, @passwordHash, @role)`);

  return result.recordset[0];
}

module.exports = { getUserByUsername, createUser };