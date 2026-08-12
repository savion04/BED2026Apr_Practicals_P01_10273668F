const sql = require('mssql');
require('dotenv').config();

const dbConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE,
  port: parseInt(process.env.DB_PORT, 10) || 1433,
  options: {
    encrypt: true,
    trustServerCertificate: true
  }
};

async function getAllBooks() {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    const result = await request.query(
      'SELECT book_id AS id, title, author, availability FROM Books'
    );
    return result.recordset;
  } finally {
    if (connection) await connection.close();
  }
}

async function updateBookAvailability(bookId, availability) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input('bookId', sql.Int, bookId);
    request.input('availability', sql.Char, availability);

    const result = await request.query(
      `UPDATE Books SET availability = @availability
       OUTPUT INSERTED.book_id AS id, INSERTED.title, INSERTED.author, INSERTED.availability
       WHERE book_id = @bookId`
    );

    if (result.recordset.length === 0) {
      return null; // no book matched that id
    }
    return result.recordset[0];
  } finally {
    if (connection) await connection.close();
  }
}

module.exports = { getAllBooks, updateBookAvailability };