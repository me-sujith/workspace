# Book Review API - Postman Collection Guide

## 📋 Overview
This Postman collection covers all 14 tasks for the Book Review REST API project. The collection is organized into logical groups and includes automatic JWT token management.

## 🚀 Quick Start

### 1. Import Collection
1. Open Postman
2. Click "Import" button
3. Select the `Book_Review_API_Collection.postman_collection.json` file
4. The collection will be imported with all endpoints organized by task

### 2. Set Environment Variables
The collection uses these variables automatically:
- `{{baseUrl}}` - Set to `http://localhost:3000` (default)
- `{{jwtToken}}` - Automatically populated after login
- `{{userId}}` - Automatically populated after login
- `{{reviewId}}` - Automatically populated after creating a review

## 📚 Task Breakdown

### General User APIs (Tasks 1-5) - No Authentication Required

#### Task 1: Get All Books - 2 Points
- **Endpoint**: `GET {{baseUrl}}/api/books`
- **Description**: Get the book list available in the shop
- **Response**: List of all books with details

#### Task 2: Get Book by ISBN - 2 Points
- **Endpoint**: `GET {{baseUrl}}/api/books/isbn/{isbn}`
- **Example**: `GET {{baseUrl}}/api/books/isbn/978-0-7475-3269-9`
- **Description**: Get the books based on ISBN
- **Response**: Book details for the specified ISBN

#### Task 3: Get Books by Author - 2 Points
- **Endpoint**: `GET {{baseUrl}}/api/books/author/{author}`
- **Example**: `GET {{baseUrl}}/api/books/author/J.K. Rowling`
- **Description**: Get all books by Author
- **Response**: List of books by the specified author

#### Task 4: Get Books by Title - 2 Points
- **Endpoint**: `GET {{baseUrl}}/api/books/title/{title}`
- **Example**: `GET {{baseUrl}}/api/books/title/Harry Potter`
- **Description**: Get all books based on Title
- **Response**: List of books matching the title

#### Task 5: Get Book Reviews - 2 Points
- **Endpoint**: `GET {{baseUrl}}/api/books/{isbn}/reviews`
- **Example**: `GET {{baseUrl}}/api/books/978-0-7475-3269-9/reviews`
- **Description**: Get book Review
- **Response**: All reviews for the specified book

### Authentication APIs (Tasks 6-7)

#### Task 6: Register New User - 3 Points
- **Endpoint**: `POST {{baseUrl}}/api/auth/register`
- **Body**:
```json
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}
```
- **Description**: Register New user
- **Response**: User created successfully with user ID

#### Task 7: Login User - 3 Points
- **Endpoint**: `POST {{baseUrl}}/api/auth/login`
- **Body**:
```json
{
  "username": "testuser",
  "password": "password123"
}
```
- **Description**: Login as a Registered user
- **Response**: JWT token and user information
- **Note**: JWT token is automatically saved to `{{jwtToken}}` variable

### Registered User APIs (Tasks 8-9) - Authentication Required

#### Task 8: Add/Modify Book Review - 2 Points
- **Add Review Endpoint**: `POST {{baseUrl}}/api/reviews`
- **Update Review Endpoint**: `PUT {{baseUrl}}/api/reviews/{reviewId}`
- **Headers**: `Authorization: Bearer {{jwtToken}}`
- **Body for Add**:
```json
{
  "isbn": "978-0-7475-3269-9",
  "rating": 5,
  "comment": "Excellent book! Highly recommended.",
  "userId": "{{userId}}"
}
```
- **Body for Update**:
```json
{
  "rating": 4,
  "comment": "Great book, but could be better."
}
```
- **Description**: Add/Modify a book review
- **Response**: Review created/updated successfully

#### Task 9: Delete Book Review - 2 Points
- **Endpoint**: `DELETE {{baseUrl}}/api/reviews/{reviewId}`
- **Headers**: `Authorization: Bearer {{jwtToken}}`
- **Description**: Delete book review added by that particular user
- **Response**: Review deleted successfully

### Async/Promise Methods (Tasks 10-13) - Node.js Implementation

#### Task 10: Get All Books (Async Callback) - 2 Points
- **Endpoint**: `GET {{baseUrl}}/api/books/async`
- **Description**: Get all books using async callback function
- **Implementation**: Uses `setTimeout` with Promise wrapper to simulate async operation

#### Task 11: Search by ISBN (Promises) - 2 Points
- **Endpoint**: `GET {{baseUrl}}/api/books/promise/isbn/{isbn}`
- **Example**: `GET {{baseUrl}}/api/books/promise/isbn/978-0-7475-3269-9`
- **Description**: Search by ISBN using Promises
- **Implementation**: Uses Promise constructor with setTimeout

#### Task 12: Search by Author (Promises) - 2 Points
- **Endpoint**: `GET {{baseUrl}}/api/books/promise/author/{author}`
- **Example**: `GET {{baseUrl}}/api/books/promise/author/J.K. Rowling`
- **Description**: Search by Author using Promises
- **Implementation**: Uses Promise constructor with setTimeout

#### Task 13: Search by Title (Promises) - 2 Points
- **Endpoint**: `GET {{baseUrl}}/api/books/promise/title/{title}`
- **Example**: `GET {{baseUrl}}/api/books/promise/title/Harry Potter`
- **Description**: Search by Title using Promises
- **Implementation**: Uses Promise constructor with setTimeout

### Utility APIs

#### Health Check
- **Endpoint**: `GET {{baseUrl}}/health`
- **Description**: Check API server health status
- **Response**: Server status, timestamp, and environment

#### External Books Search (Axios)
- **Endpoint**: `GET {{baseUrl}}/api/books/external/search?q={query}`
- **Example**: `GET {{baseUrl}}/api/books/external/search?q=harry+potter`
- **Description**: Search external books using Axios (Google Books API)
- **Implementation**: Uses Axios to call Google Books API

## 🔧 Testing Workflow

### 1. Start the Server
```bash
npm run dev
```

### 2. Test General APIs (Tasks 1-5)
- Run these endpoints first to verify basic functionality
- No authentication required

### 3. Test Authentication (Tasks 6-7)
- Register a new user
- Login to get JWT token
- Token is automatically saved

### 4. Test Protected APIs (Tasks 8-9)
- Use the saved JWT token
- Create, update, and delete reviews
- Review ID is automatically saved

### 5. Test Async/Promise Methods (Tasks 10-13)
- Test all Promise-based endpoints
- Verify async behavior with setTimeout simulation

## 📊 Response Format

All API responses follow this standard format:
```json
{
  "success": true/false,
  "data": {...},
  "message": "Description of the operation",
  "error": "Error message (if any)"
}
```

## 🔐 Authentication Flow

1. **Register**: Create new user account
2. **Login**: Get JWT token
3. **Use Token**: Include in Authorization header for protected routes
4. **Automatic**: Token is saved and reused automatically

## ⚠️ Important Notes

- **Port**: Ensure server is running on port 3000 (or update `{{baseUrl}}`)
- **JWT Token**: Automatically managed by Postman collection
- **Review ID**: Automatically captured after creating reviews
- **Error Handling**: All endpoints include proper error responses
- **Async Operations**: Tasks 10-13 use setTimeout to simulate async behavior

## 🎯 Task Completion Checklist

- [ ] Task 1: Get book list (2 points)
- [ ] Task 2: Get books by ISBN (2 points)
- [ ] Task 3: Get books by Author (2 points)
- [ ] Task 4: Get books by Title (2 points)
- [ ] Task 5: Get book Review (2 points)
- [ ] Task 6: Register New user (3 points)
- [ ] Task 7: Login as Registered user (3 points)
- [ ] Task 8: Add/Modify book review (2 points)
- [ ] Task 9: Delete book review (2 points)
- [ ] Task 10: Get all books using async callback (2 points)
- [ ] Task 11: Search by ISBN using Promises (2 points)
- [ ] Task 12: Search by Author using Promises (2 points)
- [ ] Task 13: Search by Title using Promises (2 points)
- [ ] Task 14: GitHub submission (2 points)

**Total Points: 30**

## 🚀 Next Steps

1. Import the collection into Postman
2. Start your Node.js server
3. Test each endpoint systematically
4. Verify all 14 tasks are working correctly
5. Submit your GitHub project link for Task 14

Happy testing! 🎉
