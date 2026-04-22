# 🎓 Online Course Platform — Backend API

A RESTful backend API for an online learning platform where **instructors** create courses and **students** enroll, learn, and interact with content.

Built with **Node.js**, **Express**, and **MongoDB (Mongoose)**.

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
  - [Health](#health)
  - [Auth](#auth)
  - [Courses](#courses)
  - [Lessons](#lessons)
  - [Enrollments & Progress](#enrollments--progress)
  - [Comments](#comments)
- [Postman Collection](#postman-collection)
- [Data Models](#data-models)

---

## ✨ Features

### Core
- ✅ JWT-based user authentication (register & login)
- ✅ Two roles: **Instructor** and **Student**
- ✅ Instructors can create, update, and delete their own courses
- ✅ Courses contain ordered lessons
- ✅ Students can enroll in courses
- ✅ Students can comment on lessons (enrollment required)

### Extra
- ⭐ Course ratings (1–5 stars, enrollment required, re-rating supported)
- 📈 Lesson progress tracking (auto-calculated % based on completed lessons)
- 🔍 Course search by keyword (title & description)
- 🏷️ Course categories with filter support

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Validation | express-validator |
| Logging | Morgan |

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── app.js                  # Express app setup & route registration
│   ├── server.js               # Server entry point
│   ├── config/                 # DB connection config
│   ├── controllers/            # Request handlers
│   │   ├── auth.controller.js
│   │   ├── course.controller.js
│   │   ├── lesson.controller.js
│   │   ├── enrollment.controller.js
│   │   └── comment.controller.js
│   ├── models/                 # Mongoose schemas
│   │   ├── user.model.js
│   │   ├── course.model.js
│   │   ├── lesson.model.js
│   │   ├── enrollment.model.js
│   │   ├── comment.model.js
│   │   └── rating.model.js
│   ├── routes/                 # Express routers
│   │   ├── auth.route.js
│   │   ├── course.route.js
│   │   ├── lesson.route.js
│   │   ├── enrollment.route.js
│   │   └── comment.route.js
│   ├── middlewares/
│   │   ├── auth.middleware.js       # protect + authorize
│   │   ├── asyncHandler.middleware.js
│   │   ├── errorHandler.middleware.js
│   │   ├── notFound.middleware.js
│   │   └── validation.middleware.js
│   ├── validators/             # express-validator rule sets
│   └── utils/
│       ├── generateToken.js
│       └── appError.js
├── .env
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/) running locally on port `27017`
  - Or use a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) connection string

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `backend/` directory (one already exists — update values as needed):

```env
MONGO_URI=mongodb://localhost:27017/course-platform
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
JWT_EXPIRES_IN=7d
```

### 3. Start the Server

```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

Server runs at: **`http://localhost:5000`**

---

## ⚙️ Environment Variables

| Variable | Description | Default |
|---|---|---|
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/course-platform` |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment (`development` / `production` / `test`) | `development` |
| `JWT_SECRET` | Secret key for signing JWT tokens | *(required)* |
| `JWT_EXPIRES_IN` | JWT token lifetime | `7d` |

---

## 📡 API Endpoints

**Base URL:** `http://localhost:5000`

### Authentication Headers

| Header | Value |
|---|---|
| `Authorization` | `Bearer <token>` |
| `Content-Type` | `application/json` |

> 🔓 **Public** — no token required  
> 🔐 **Protected** — requires any valid token  
> 👨‍🏫 **Instructor only** — requires instructor token  
> 🎓 **Student only** — requires student token

---

### Health

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/health` | 🔓 Public | Check if server is running |

---

### Auth

#### `POST /api/auth/register`
Register a new user.

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "instructor"
}
```
> `role` accepts: `"instructor"` or `"student"` (default: `"student"`)

**Response `201`:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": { "id": "...", "name": "John Doe", "email": "john@example.com", "role": "instructor" },
    "token": "<jwt_token>"
  }
}
```

---

#### `POST /api/auth/login`
Login with existing credentials.

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response `200`:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": { "id": "...", "name": "John Doe", "email": "john@example.com", "role": "instructor" },
    "token": "<jwt_token>"
  }
}
```

---

### Courses

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/courses` | 🔓 Public | Get all courses (with filters) |
| `POST` | `/api/courses` | 👨‍🏫 Instructor | Create a new course |
| `GET` | `/api/courses/:id` | 🔓 Public | Get a course with its lessons |
| `PATCH` | `/api/courses/:id` | 👨‍🏫 Instructor | Update your own course |
| `DELETE` | `/api/courses/:id` | 👨‍🏫 Instructor | Delete your own course + lessons |
| `POST` | `/api/courses/:id/rate` | 🎓 Student | Rate a course (must be enrolled) |

#### `GET /api/courses` — Query Parameters

| Param | Type | Description |
|---|---|---|
| `search` | string | Search in title & description |
| `category` | string | Filter by category |
| `instructor` | ObjectId | Filter by instructor ID |
| `page` | number | Page number (default: `1`) |
| `limit` | number | Results per page (default: `10`, max: `100`) |

**Example:** `GET /api/courses?search=javascript&category=programming&page=1&limit=5`

---

#### `POST /api/courses` — Create Course

**Headers:** `Authorization: Bearer <instructorToken>`

**Body:**
```json
{
  "title": "Complete JavaScript Course",
  "description": "Learn JavaScript from scratch to advanced level with hands-on projects.",
  "category": "programming"
}
```

| Field | Required | Rules |
|---|---|---|
| `title` | ✅ | min 3 chars, max 120 chars |
| `description` | ✅ | min 10 chars |
| `category` | ❌ | defaults to `"general"` |

---

#### `PATCH /api/courses/:id` — Update Course

**Headers:** `Authorization: Bearer <instructorToken>`

**Body:** (all fields optional)
```json
{
  "title": "Updated Course Title",
  "description": "Updated description with new content.",
  "category": "web-development"
}
```

---

#### `POST /api/courses/:id/rate` — Rate a Course

**Headers:** `Authorization: Bearer <studentToken>`

**Body:**
```json
{
  "value": 5
}
```

> `value` must be an integer from **1 to 5**. You can rate again to update your rating.

---

### Lessons

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/courses/:courseId/lessons` | 🔓 Public | Get all lessons in a course |
| `POST` | `/api/courses/:courseId/lessons` | 👨‍🏫 Instructor | Add a lesson to your course |
| `PATCH` | `/api/lessons/:lessonId` | 👨‍🏫 Instructor | Update a lesson |
| `DELETE` | `/api/lessons/:lessonId` | 👨‍🏫 Instructor | Delete a lesson |

#### `POST /api/courses/:courseId/lessons` — Create Lesson

**Headers:** `Authorization: Bearer <instructorToken>`

**Body:**
```json
{
  "title": "Introduction to Variables",
  "content": "In this lesson we cover variables in JavaScript, including var, let, and const.",
  "order": 1
}
```

| Field | Required | Rules |
|---|---|---|
| `title` | ✅ | min 3, max 120 chars |
| `content` | ✅ | min 10 chars |
| `order` | ✅ | integer starting from 1, unique per course |

---

#### `PATCH /api/lessons/:lessonId` — Update Lesson

**Headers:** `Authorization: Bearer <instructorToken>`

**Body:** (all fields optional)
```json
{
  "title": "Updated Lesson Title",
  "content": "Updated lesson content with more examples and explanations.",
  "order": 2
}
```

---

### Enrollments & Progress

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/courses/:courseId/enroll` | 🎓 Student | Enroll in a course |
| `GET` | `/api/enrollments/me` | 🎓 Student | Get all my enrollments with progress |
| `PATCH` | `/api/courses/:courseId/lessons/:lessonId/complete` | 🎓 Student | Mark a lesson as completed |

#### `POST /api/courses/:courseId/enroll`

**Headers:** `Authorization: Bearer <studentToken>`

No body required. Returns `409` if already enrolled.

---

#### `PATCH /api/courses/:courseId/lessons/:lessonId/complete`

**Headers:** `Authorization: Bearer <studentToken>`

No body required. Automatically recalculates `progress` percentage:

```
progress = (completedLessons / totalLessons) × 100
```

---

### Comments

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/lessons/:lessonId/comments` | 🔓 Public | Get all comments on a lesson |
| `POST` | `/api/lessons/:lessonId/comments` | 🎓 Student | Add a comment (must be enrolled) |

#### `POST /api/lessons/:lessonId/comments` — Add Comment

**Headers:** `Authorization: Bearer <studentToken>`

**Body:**
```json
{
  "content": "Great lesson! The explanation was very clear and helpful."
}
```

| Field | Required | Rules |
|---|---|---|
| `content` | ✅ | min 1, max 1000 chars |

---

## 📬 Postman Collection

A ready-to-import Postman collection is included in the project root:

```
OnlineCourseplatform.postman_collection.json
```

### How to Import

1. Open **Postman**
2. Click **Import** (top-left)
3. Select `OnlineCourseplatform.postman_collection.json`
4. Click **Import**

### Auto-Variable Magic 🪄

The collection uses **test scripts** to automatically save values into collection variables after each request:

| After running... | Saves to variable |
|---|---|
| Register Instructor / Login Instructor | `{{instructorToken}}` |
| Register Student / Login Student | `{{studentToken}}` |
| Create Course | `{{courseId}}` |
| Create Lesson | `{{lessonId}}` |

All subsequent requests use `{{courseId}}`, `{{lessonId}}`, etc. automatically — no manual copy-paste needed.

### Recommended Test Order

```
1.  Register Instructor       → saves {{instructorToken}}
2.  Register Student          → saves {{studentToken}}
3.  Create Course             → saves {{courseId}}
4.  Create Lesson             → saves {{lessonId}}
5.  Get All Courses           → public, no token needed
6.  Get Course by ID          → public, no token needed
7.  Enroll in Course          → uses {{studentToken}} + {{courseId}}
8.  Mark Lesson Completed     → uses {{studentToken}} + {{courseId}} + {{lessonId}}
9.  Rate Course               → uses {{studentToken}} + {{courseId}}
10. Add Comment on Lesson     → uses {{studentToken}} + {{lessonId}}
11. Get Lesson Comments       → public, no token needed
12. Get My Enrollments        → uses {{studentToken}}
```

---

## 🗄️ Data Models

### User
| Field | Type | Notes |
|---|---|---|
| `name` | String | 2–50 chars |
| `email` | String | unique, lowercase |
| `password` | String | hashed with bcrypt, hidden from queries |
| `role` | String | `"student"` or `"instructor"` |

### Course
| Field | Type | Notes |
|---|---|---|
| `title` | String | 3–120 chars |
| `description` | String | min 10 chars |
| `instructor` | ObjectId → User | ref to creator |
| `category` | String | default: `"general"` |
| `ratingsAverage` | Number | 0–5, auto-updated |
| `ratingsCount` | Number | auto-updated |

### Lesson
| Field | Type | Notes |
|---|---|---|
| `title` | String | 3–120 chars |
| `content` | String | min 10 chars |
| `course` | ObjectId → Course | parent course |
| `order` | Number | unique per course, starts at 1 |

### Enrollment
| Field | Type | Notes |
|---|---|---|
| `student` | ObjectId → User | |
| `course` | ObjectId → Course | unique pair (student + course) |
| `progress` | Number | 0–100 (%) |
| `completedLessons` | [ObjectId] → Lesson | list of completed lesson IDs |

### Comment
| Field | Type | Notes |
|---|---|---|
| `user` | ObjectId → User | |
| `lesson` | ObjectId → Lesson | |
| `content` | String | 1–1000 chars |

### Rating
| Field | Type | Notes |
|---|---|---|
| `user` | ObjectId → User | |
| `course` | ObjectId → Course | unique pair (user + course) |
| `value` | Number | 1–5 integer |

---

## 🔒 Error Responses

All errors follow this format:

```json
{
  "success": false,
  "message": "Error description here"
}
```

| Status Code | Meaning |
|---|---|
| `400` | Bad request / Validation failed |
| `401` | Unauthorized — missing or invalid token |
| `403` | Forbidden — insufficient permissions |
| `404` | Resource not found |
| `409` | Conflict — duplicate (e.g., already enrolled) |
| `500` | Internal server error |
