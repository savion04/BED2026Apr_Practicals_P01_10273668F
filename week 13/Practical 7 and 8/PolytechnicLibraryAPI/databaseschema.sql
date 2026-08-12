CREATE TABLE Users (
    user_id INT IDENTITY(1,1) PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    passwordHash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('member', 'librarian'))
);

CREATE TABLE Books (
    book_id INT IDENTITY(1,1) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    availability CHAR(1) NOT NULL CHECK (availability IN ('Y', 'N'))
);

-- sample data
INSERT INTO Books (title, author, availability) VALUES
('The Hobbit', 'J.R.R. Tolkien', 'Y'),
('Clean Code', 'Robert C. Martin', 'Y'),
('Dune', 'Frank Herbert', 'N');