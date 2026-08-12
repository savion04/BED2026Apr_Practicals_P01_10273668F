// book.test.js
const Book = require('../models/bookModel');
const sql = require('mssql');

jest.mock('mssql');

describe('Book.getAllBooks', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should retrieve all books from the database', async () => {
    const mockBooks = [
      { id: 1, title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', availability: 'Y' },
      { id: 2, title: "The Hitchhiker's Guide to the Galaxy", author: 'Douglas Adams', availability: 'N' },
    ];

    const mockRequest = {
      query: jest.fn().mockResolvedValue({ recordset: mockBooks }),
    };
    const mockConnection = {
      request: jest.fn().mockReturnValue(mockRequest),
      close: jest.fn().mockResolvedValue(undefined),
    };

    sql.connect.mockResolvedValue(mockConnection);

    const books = await Book.getAllBooks();

    expect(sql.connect).toHaveBeenCalledWith(expect.any(Object));
    expect(mockConnection.close).toHaveBeenCalledTimes(1);
    expect(books).toHaveLength(2);
    expect(books[0].id).toBe(1);
    expect(books[0].title).toBe('The Lord of the Rings');
    expect(books[0].author).toBe('J.R.R. Tolkien');
    expect(books[0].availability).toBe('Y');
    expect(books[1].id).toBe(2);
    expect(books[1].title).toBe("The Hitchhiker's Guide to the Galaxy");
    expect(books[1].author).toBe('Douglas Adams');
    expect(books[1].availability).toBe('N');
  });

  it('should handle errors when retrieving books', async () => {
    const errorMessage = 'Database Error';
    sql.connect.mockRejectedValue(new Error(errorMessage));
    await expect(Book.getAllBooks()).rejects.toThrow(errorMessage);
  });
});

describe('Book.updateBookAvailability', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should update the availability of a book', async () => {
    const mockUpdatedBook = {
      id: 1,
      title: 'The Lord of the Rings',
      author: 'J.R.R. Tolkien',
      availability: 'N',
    };

    const mockRequest = {
      input: jest.fn(),
      query: jest.fn().mockResolvedValue({ recordset: [mockUpdatedBook] }),
    };
    const mockConnection = {
      request: jest.fn().mockReturnValue(mockRequest),
      close: jest.fn().mockResolvedValue(undefined),
    };

    sql.connect.mockResolvedValue(mockConnection);

    const result = await Book.updateBookAvailability(1, 'N');

    expect(sql.connect).toHaveBeenCalledWith(expect.any(Object));
    expect(mockRequest.input).toHaveBeenCalledWith('bookId', sql.Int, 1);
    expect(mockRequest.input).toHaveBeenCalledWith('availability', sql.Char, 'N');
    expect(mockConnection.close).toHaveBeenCalledTimes(1);
    expect(result).toEqual(mockUpdatedBook);
  });

  it('should return null if book with the given id does not exist', async () => {
    const mockRequest = {
      input: jest.fn(),
      query: jest.fn().mockResolvedValue({ recordset: [] }), // no rows matched
    };
    const mockConnection = {
      request: jest.fn().mockReturnValue(mockRequest),
      close: jest.fn().mockResolvedValue(undefined),
    };

    sql.connect.mockResolvedValue(mockConnection);

    const result = await Book.updateBookAvailability(999, 'N');

    expect(result).toBeNull();
    expect(mockConnection.close).toHaveBeenCalledTimes(1);
  });

  it('should handle database errors', async () => {
    const errorMessage = 'Database Error';
    sql.connect.mockRejectedValue(new Error(errorMessage));

    await expect(Book.updateBookAvailability(1, 'N')).rejects.toThrow(errorMessage);
  });
});