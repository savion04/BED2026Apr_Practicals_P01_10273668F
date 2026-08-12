const Book = require('../models/bookModel');

async function getAllBooks(req, res) {
  try {
    const books = await Book.getAllBooks();
    res.json(books);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error retrieving books');
  }
}

async function updateBookAvailability(req, res) {
  const { bookId } = req.params;
  const { availability } = req.body;

  try {
    const updatedBook = await Book.updateBookAvailability(bookId, availability);
    res.json(updatedBook);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error updating book availability');
  }
}

module.exports = { getAllBooks, updateBookAvailability };