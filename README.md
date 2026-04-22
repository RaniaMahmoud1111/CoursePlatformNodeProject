#  Online Course Platform — Backend API

This is a simple backend API for an online learning platform where instructors can create courses and students can enroll, learn, and interact with lessons.

The project is built using Node.js, Express, and MongoDB, and focuses on clean, practical functionality rather than over-complication.

---

##  What this project does

* Users can register and log in using JWT authentication
* There are two roles: **student** and **instructor**
* Instructors can create and manage courses and lessons
* Students can enroll in courses and track their progress
* Students can comment on lessons
* Courses can be rated from 1 to 5 stars

---

##  Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT for authentication
* bcrypt for password hashing

---

##  Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file:

```env
MONGO_URI=mongodb://localhost:27017/course-platform
PORT=5000
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

3. Run the server:

```bash
npm run dev
```

The server will run on:

```
http://localhost:5000
```

---

##  Authentication

Protected routes require a token in the header:

```
Authorization: Bearer <your_token>
```

---

##  Main API Endpoints

### Auth

* `POST /api/auth/register`
* `POST /api/auth/login`

### Courses

* `GET /api/courses`
* `POST /api/courses` (instructor only)
* `GET /api/courses/:id`
* `PATCH /api/courses/:id`
* `DELETE /api/courses/:id`
* `POST /api/courses/:id/rate`

### Lessons

* `GET /api/courses/:courseId/lessons`
* `POST /api/courses/:courseId/lessons`
* `PATCH /api/lessons/:id`
* `DELETE /api/lessons/:id`

### Enrollment

* `POST /api/courses/:id/enroll`
* `GET /api/enrollments/me`
* `PATCH mark lesson as complete`

### Comments

* `GET /api/lessons/:id/comments`
* `POST /api/lessons/:id/comments`

---

##  Data Overview

* Users have a role (student or instructor)
* Courses belong to instructors
* Lessons belong to courses
* Students enroll in courses
* Progress is tracked automatically
* Comments are linked to lessons
* Ratings are linked to courses

---


* Easy to understand
* Easy to extend
* Suitable for learning backend development

You can build on top of it by adding features like file uploads, payments, or a frontend app.

---
