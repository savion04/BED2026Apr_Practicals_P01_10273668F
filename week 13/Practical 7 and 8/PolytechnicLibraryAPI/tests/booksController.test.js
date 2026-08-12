const booksController = require('../controllers/bookController');
const Book = require('../models/bookModel');

jest.mock('../models/bookModel');

describe('booksController.getAllBooks', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should fetch all books and return a JSON response', async () => {
    const mockBooks = [
      { id: 1, title: 'The Lord of the Rings' },
      { id: 2, title: "The Hitchhiker's Guide to the Galaxy" },
    ];

    Book.getAllBooks.mockResolvedValue(mockBooks);

    const req = {};
    const res = { json: jest.fn() };

    await booksController.getAllBooks(req, res);

    expect(Book.getAllBooks).toHaveBeenCalledTimes(1);
    expect(res.json).toHaveBeenCalledWith(mockBooks);
  });

  it('should handle errors and return a 500 status with error message', async () => {
    const errorMessage = 'Database error';
    Book.getAllBooks.mockRejectedValue(new Error(errorMessage));

    const req = {};
    const res = {
      status: jest.fn().mockReturnThis(),
      send: jest.fn(),
    };

    await booksController.getAllBooks(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith('Error retrieving books');
  });
});

describe('booksController.updateBookAvailability', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should update a book\'s availability and return the updated book as JSON', async () => {
    const mockUpdatedBook = { id: 1, title: 'The Lord of the Rings', availability: 'N' };

    Book.updateBookAvailability.mockResolvedValue(mockUpdatedBook);

    const req = {
      params: { bookId: 1 },
      body: { availability: 'N' },
    };
    const res = { json: jest.fn() };

    await booksController.updateBookAvailability(req, res);

    expect(Book.updateBookAvailability).toHaveBeenCalledWith(1, 'N');
    expect(res.json).toHaveBeenCalledWith(mockUpdatedBook);
  });

  it('should handle errors and return a 500 status with error message', async () => {
    const errorMessage = 'Database error';
    Book.updateBookAvailability.mockRejectedValue(new Error(errorMessage));

    const req = {
      params: { bookId: 1 },
      body: { availability: 'N' },
    };
    const res = {
      status: jest.fn().mockReturnThis(),
      send: jest.fn(),
    };

    await booksController.updateBookAvailability(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith('Error updating book availability');
  });
});