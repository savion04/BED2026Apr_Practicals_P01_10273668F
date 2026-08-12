# Polytechnic Library API

Backend API for the Polytechnic Library's book borrowing and user account system.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` and fill in your SQL Server credentials and a JWT secret.
3. Run `sql/createTables.sql` against your SQL Server database to create the `Users` and `Books` tables.
4. `npm run dev` (or `npm start`)

## Endpoints

| Method | Endpoint                          | Access               | Description                     |
|--------|------------------------------------|-----------------------|----------------------------------|
| POST   | /register                          | Public                | Register a new user (member/librarian) |
| POST   | /login                             | Public                | Log in, returns a JWT           |
| GET    | /books                             | member, librarian     | List all books                  |
| PUT    | /books/:bookId/availability        | librarian only        | Update a book's availability    |

## Auth

Send the JWT in requests to protected routes as:
`Authorization: Bearer <token>`

## Tech stack
Node.js, Express, mssql, bcryptjs, jsonwebtoken