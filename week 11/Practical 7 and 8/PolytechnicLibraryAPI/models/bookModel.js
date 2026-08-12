const { sql, getConnection } = require('../config/db');

async function getAllBooks() {
  const pool = await getConnection();
  const result = await pool.request()
    .query('SELECT book_id, title, author, availability FROM Books');

  return result.recordset;
}

async function getBookById(bookId) {
  const pool = await getConnection();
  const result = await pool.request()
    .input('bookId', sql.Int, bookId)
    .query('SELECT * FROM Books WHERE book_id = @bookId');

  return result.recordset[0];
}

async function updateBookAvailability(bookId, availability) {
  const pool = await getConnection();
  const result = await pool.request()
    .input('bookId', sql.Int, bookId)
    .input('availability', sql.Char, availability)
    .query(`UPDATE Books
            SET availability = @availability
            OUTPUT INSERTED.book_id, INSERTED.title, INSERTED.author, INSERTED.availability
            WHERE book_id = @bookId`);

  return result.recordset[0]; // undefined if bookId didn't exist
}

module.exports = { getAllBooks, getBookById, updateBookAvailability };