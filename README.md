# BookVault – Book Management REST API

A simple RESTful API built using **Node.js and Express.js** to manage a collection of books through CRUD operations.

## Project Overview

BookVault allows users to create, retrieve, update, and delete book records using HTTP requests. Book information is stored in a JavaScript array in memory, without requiring a database.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman
- Visual Studio Code

## Features

- Retrieve all books.
- Add a new book.
- Update an existing book using its ID.
- Delete a book using its ID.
- Validate incoming book details.
- Handle invalid IDs and missing data with appropriate HTTP status codes.

## Project Structure

```text
BookVault/
│
├── node_modules/
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation and Setup

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project folder**

```bash
cd BookVault
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the server**

```bash
node server.js
```

The API will run at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/books` | Retrieve all books |
| POST | `/books` | Add a new book |
| PUT | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a book |

### Sample Book Object

```json
{
  "id": 1,
  "title": "The Alchemist",
  "author": "Paulo Coelho"
}
```

### POST Request Example

Endpoint: `POST /books`

```json
{
  "title": "Rich Dad Poor Dad",
  "author": "Robert Kiyosaki"
}
```

### PUT Request Example

Endpoint: `PUT /books/2`

```json
{
  "title": "Atomic Habits - Revised Edition",
  "author": "James Clear"
}
```

### DELETE Request Example

Endpoint: `DELETE /books/1`

No request body is required.

## HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Book created successfully |
| 400 | Invalid or incomplete input |
| 404 | Book not found |

## Testing

All API endpoints were tested using Postman, including:

- Successful GET, POST, PUT and DELETE requests.
- Missing book details.
- Invalid book IDs.
- Verification of updated and deleted records.

## Important Note

This project uses in-memory storage. Book records are reset to their initial sample data whenever the server restarts. No database is required for this assignment.

## Learning Outcomes

- Understanding REST API architecture.
- Working with Express.js routing.
- Using HTTP methods for CRUD operations.
- Handling JSON request and response data.
- Implementing middleware and input validation.
- Testing APIs using Postman.

---

**Developed as part of the Elevate Labs Web Development Internship – Task 3.**