const { getAllBooks, getBookById, updateBookAvailability } = require('../models/bookModel');

async function getBooks(req, res) {
  try {
    const books = await getAllBooks();
    return res.status(200).json(books);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

async function updateAvailability(req, res) {
  const { bookId } = req.params;
  const { availability } = req.body;

  try {
    if (!availability || !['Y', 'N'].includes(availability)) {
      return res.status(400).json({ message: 'availability must be "Y" or "N"' });
    }

    const existingBook = await getBookById(bookId);
    if (!existingBook) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const updatedBook = await updateBookAvailability(bookId, availability);
    return res.status(200).json({ message: 'Availability updated', book: updatedBook });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

module.exports = { getBooks, updateAvailability };