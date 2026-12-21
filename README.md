# Instagram Clone — MERN Stack

A full-stack Instagram-inspired social media application built with React, Node.js, Express, and MongoDB. This project focuses on backend development, REST API design, authentication, database integration, and building interactive frontend features.

## Features

### Authentication
- User registration and login
- Password hashing with bcrypt
- JWT-based authentication
- Protected API routes
- Input validation and error handling

### Posts
- Create posts with captions and image URLs
- View posts in the feed
- Edit and delete your own posts
- Like and unlike posts
- Add comments to posts
- Enforce post ownership through authenticated user IDs

### User Interface
- Responsive three-column layout
- Login and registration screens
- Interactive feed
- User profile displaying their posts
- Sidebar navigation and logout
- Loading, error, and empty states

## Tech Stack

**Frontend**
- React 19
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express 5
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs

**Testing**
- Jest
- Supertest
- MongoDB Memory Server

## Project Structure

```text
instagram-clone-mern/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth.jsx
│   │   │   ├── CreatePost.jsx
│   │   │   ├── Feed.jsx
│   │   │   ├── PostCard.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Suggestions.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── postController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Post.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── postRoutes.js
│   ├── tests/
│   │   ├── app.test.js
│   │   ├── auth.test.js
│   │   ├── posts.test.js
│   │   └── testDatabase.js
│   ├── app.js
│   ├── index.js
│   └── package.json
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/nima-hashi/instagram-clone-mern.git
cd instagram-clone-mern
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server/` directory:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret
```

Use your own MongoDB connection string and a securely generated random JWT secret. Never commit your `.env` file.

Start the backend:

```bash
node index.js
```

The backend runs on:

`http://localhost:5000`

### 3. Set up the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local Vite URL:

`http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:5000`

### Authentication

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Log in an existing user | No |

### Posts

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/api/posts` | Retrieve all posts | No |
| POST | `/api/posts` | Create a post | Yes |
| PUT | `/api/posts/:id` | Update a post | Yes |
| DELETE | `/api/posts/:id` | Delete a post | Yes |
| PUT | `/api/posts/:id/like` | Like or unlike a post | Yes |
| POST | `/api/posts/:id/comments` | Add a comment | Yes |

Protected endpoints require a JWT in the authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Example Request Bodies

**Register**

```json
{
  "username": "jane",
  "email": "jane@example.com",
  "password": "your_password"
}
```

**Login**

```json
{
  "email": "jane@example.com",
  "password": "your_password"
}
```

**Create a post**

```json
{
  "caption": "My first post!",
  "imageUrl": "https://example.com/image.jpg"
}
```

**Add a comment**

```json
{
  "text": "Great post!"
}
```

## Running Tests

The backend uses Jest and Supertest to test API behavior.

Tests run against a temporary MongoDB instance using MongoDB Memory Server, so they do not require your production database.

From the `server/` directory:

```bash
npm test
```

The test suite covers:

- Application health check
- User registration and validation
- Login and authentication
- Duplicate account handling
- Post creation and retrieval
- Like and unlike functionality
- Comment creation and validation
- Post ownership and authorization
- Post updates and deletion
- Invalid authentication tokens

**Current test coverage: 24 passing automated tests across 3 test suites.**

## Learning Goals

This project was built to gain practical experience with:

- Designing and implementing REST APIs
- Structuring a Node.js and Express backend
- Modeling data with MongoDB and Mongoose
- Implementing JWT authentication and authorization
- Managing React state and component communication
- Connecting a frontend to a backend API
- Writing automated integration tests
- Handling validation, errors, and database operations

## Author

**Nima Hashi**

- GitHub: [nima-hashi](https://github.com/nima-hashi)
- LinkedIn: [nimahashi](https://www.linkedin.com/in/nimahashi)
- Medium: [@nimahashii](https://medium.com/@nimahashii)