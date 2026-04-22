require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./src/models/user.model");
const Course = require("./src/models/course.model");
const Lesson = require("./src/models/lesson.model");
const Enrollment = require("./src/models/enrollment.model");
const Comment = require("./src/models/comment.model");

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected for seeding");
};

const seedData = async () => {
  try {
    await User.deleteMany({});
    await Course.deleteMany({});
    await Lesson.deleteMany({});
    await Enrollment.deleteMany({});
    await Comment.deleteMany({});

    const instructors = await User.create([
      {
        name: "Dr. Sarah Johnson",
        email: "sarah@instructor.com",
        password: "password123",
        role: "instructor",
      },
      {
        name: "Prof. Michael Chen",
        email: "michael@instructor.com",
        password: "password123",
        role: "instructor",
      },
      {
        name: "Emma Patel",
        email: "emma@instructor.com",
        password: "password123",
        role: "instructor",
      },
    ]);

    const students = await User.create([
      {
        name: "Alice Smith",
        email: "alice@student.com",
        password: "password123",
        role: "student",
      },
      {
        name: "Bob Wilson",
        email: "bob@student.com",
        password: "password123",
        role: "student",
      },
      {
        name: "Carol Davis",
        email: "carol@student.com",
        password: "password123",
        role: "student",
      },
      {
        name: "Daniel Garcia",
        email: "daniel@student.com",
        password: "password123",
        role: "student",
      },
      {
        name: "Priya Nair",
        email: "priya@student.com",
        password: "password123",
        role: "student",
      },
    ]);

    const courses = await Course.create([
      {
        title: "React Bootcamp: Build Modern Interfaces",
        description:
          "A full React bootcamp that covers components, hooks, state management, routing, and production-ready UI patterns.",
        instructor: instructors[0]._id,
        price: 59.99,
        duration: "10 hours",
        level: "Beginner",
        category: "Web Development",
      },
      {
        title: "Advanced Node.js and API Design",
        description:
          "Deep dive into advanced Node.js concepts, Express middleware, microservices, and API best practices.",
        instructor: instructors[1]._id,
        price: 89.99,
        duration: "14 hours",
        level: "Advanced",
        category: "Backend Development",
      },
      {
        title: "Python for Data Science",
        description:
          "Transform raw data into actionable insights using Python, pandas, NumPy, and machine learning basics.",
        instructor: instructors[0]._id,
        price: 74.99,
        duration: "18 hours",
        level: "Intermediate",
        category: "Data Science",
      },
      {
        title: "UI/UX Design Fundamentals",
        description:
          "Learn the design thinking process, wireframing, prototyping, and visual hierarchy for modern digital products.",
        instructor: instructors[2]._id,
        price: 49.99,
        duration: "8 hours",
        level: "Beginner",
        category: "Design",
      },
      {
        title: "Cloud Fundamentals with AWS",
        description:
          "Get started with cloud architecture, AWS services, deployment, and DevOps fundamentals.",
        instructor: instructors[1]._id,
        price: 69.99,
        duration: "12 hours",
        level: "Intermediate",
        category: "Cloud Computing",
      },
      {
        title: "Full-Stack JavaScript Career Path",
        description:
          "A career-ready path covering front-end, back-end, databases, and deployment strategies for JavaScript developers.",
        instructor: instructors[2]._id,
        price: 99.99,
        duration: "22 hours",
        level: "Advanced",
        category: "Career Development",
      },
    ]);

    const lessons = await Lesson.create([
      {
        title: "React Component Architecture",
        content:
          "Learn how to structure reusable components and manage nested UI patterns for scalable applications.",
        course: courses[0]._id,
        order: 1,
        duration: "18 minutes",
      },
      {
        title: "React Hooks in Practice",
        content:
          "Explore useState, useEffect, useMemo, and custom hooks to simplify state and side effect management.",
        course: courses[0]._id,
        order: 2,
        duration: "25 minutes",
      },
      {
        title: "Routing and Navigation",
        content:
          "Build multi-page React applications using React Router and improve your app navigation experience.",
        course: courses[0]._id,
        order: 3,
        duration: "22 minutes",
      },
      {
        title: "Data Fetching and Async UI",
        content:
          "Work with APIs, loading states, and error handling while keeping your interface responsive.",
        course: courses[0]._id,
        order: 4,
        duration: "20 minutes",
      },
      {
        title: "Node.js Streams and Event Loop",
        content:
          "Understand the Node.js event loop, stream processing, and non-blocking I/O patterns.",
        course: courses[1]._id,
        order: 1,
        duration: "16 minutes",
      },
      {
        title: "Secure API Authentication",
        content:
          "Implement JWT security, role-based access, and token best practices for modern APIs.",
        course: courses[1]._id,
        order: 2,
        duration: "24 minutes",
      },
      {
        title: "Database Integration with MongoDB",
        content:
          "Connect Node.js applications to MongoDB, design schemas, and build efficient queries.",
        course: courses[1]._id,
        order: 3,
        duration: "26 minutes",
      },
      {
        title: "Deploying Node Applications",
        content:
          "Learn deployment workflows for Node.js apps using cloud providers and container strategies.",
        course: courses[1]._id,
        order: 4,
        duration: "18 minutes",
      },
      {
        title: "Python Data Wrangling",
        content:
          "Clean, transform, and prepare datasets using pandas and NumPy for analysis.",
        course: courses[2]._id,
        order: 1,
        duration: "17 minutes",
      },
      {
        title: "Visualizing Data in Python",
        content:
          "Create meaningful charts, dashboards, and visual stories with matplotlib and seaborn.",
        course: courses[2]._id,
        order: 2,
        duration: "19 minutes",
      },
      {
        title: "Intro to Machine Learning",
        content:
          "Discover the fundamentals of supervised and unsupervised learning with real examples.",
        course: courses[2]._id,
        order: 3,
        duration: "30 minutes",
      },
      {
        title: "Design Research and Empathy",
        content:
          "Use research techniques and user empathy to create usable and delightful products.",
        course: courses[3]._id,
        order: 1,
        duration: "14 minutes",
      },
      {
        title: "Building Interactive Prototypes",
        content:
          "Learn how to build prototypes and test them with users for faster product iteration.",
        course: courses[3]._id,
        order: 2,
        duration: "20 minutes",
      },
      {
        title: "Cloud Architecture Basics",
        content:
          "Understand cloud design patterns, service models, and infrastructure best practices.",
        course: courses[4]._id,
        order: 1,
        duration: "18 minutes",
      },
      {
        title: "Deploying Services with AWS",
        content:
          "Get hands-on with AWS deployment, using S3, EC2, and serverless functions.",
        course: courses[4]._id,
        order: 2,
        duration: "22 minutes",
      },
      {
        title: "Full-Stack Career Foundations",
        content:
          "Build a strong career path, interview with confidence, and create a standout portfolio.",
        course: courses[5]._id,
        order: 1,
        duration: "13 minutes",
      },
      {
        title: "Real-World Project Planning",
        content:
          "Plan projects from concept to launch using practical workflows and collaboration tools.",
        course: courses[5]._id,
        order: 2,
        duration: "18 minutes",
      },
    ]);

    await Enrollment.create([
      {
        student: students[0]._id,
        course: courses[0]._id,
        progress: 60,
        completedLessons: lessons.filter((lesson) => lesson.course.equals(courses[0]._id) && lesson.order <= 2).map((lesson) => lesson._id),
      },
      {
        student: students[1]._id,
        course: courses[0]._id,
        progress: 30,
        completedLessons: lessons.filter((lesson) => lesson.course.equals(courses[0]._id) && lesson.order === 1).map((lesson) => lesson._id),
      },
      {
        student: students[2]._id,
        course: courses[1]._id,
        progress: 45,
        completedLessons: lessons.filter((lesson) => lesson.course.equals(courses[1]._id) && lesson.order <= 2).map((lesson) => lesson._id),
      },
      {
        student: students[3]._id,
        course: courses[2]._id,
        progress: 80,
        completedLessons: lessons.filter((lesson) => lesson.course.equals(courses[2]._id) && lesson.order <= 3).map((lesson) => lesson._id),
      },
      {
        student: students[4]._id,
        course: courses[3]._id,
        progress: 10,
        completedLessons: [],
      },
      {
        student: students[0]._id,
        course: courses[4]._id,
        progress: 20,
        completedLessons: [],
      },
    ]);

    const commentEntries = [
      {
        content: "The React component examples were clear and very practical.",
        user: students[0]._id,
        lesson: lessons.find((item) => item.title.includes("Component Architecture"))._id,
      },
      {
        content: "I loved the real API examples in the Node course.",
        user: students[1]._id,
        lesson: lessons.find((item) => item.title.includes("Secure API Authentication"))._id,
      },
      {
        content: "The data science visualizations made the ideas much easier to understand.",
        user: students[2]._id,
        lesson: lessons.find((item) => item.title.includes("Visualizing Data"))._id,
      },
      {
        content: "The design thinking lesson gave me new ideas for wireframing.",
        user: students[4]._id,
        lesson: lessons.find((item) => item.title.includes("Design Research"))._id,
      },
      {
        content: "I appreciated the deployment section — very practical.",
        user: students[3]._id,
        lesson: lessons.find((item) => item.title.includes("Deploying Services"))._id,
      },
      {
        content: "Great pacing and explanation of hooks.",
        user: students[1]._id,
        lesson: lessons.find((item) => item.title.includes("React Hooks"))._id,
      },
      {
        content: "This course helped me understand database relationships with MongoDB.",
        user: students[0]._id,
        lesson: lessons.find((item) => item.title.includes("Database Integration"))._id,
      },
      {
        content: "The portfolio advice was excellent for planning my next project.",
        user: students[2]._id,
        lesson: lessons.find((item) => item.title.includes("Career Foundations"))._id,
      },
      {
        content: "I can already apply the cloud architecture patterns at work.",
        user: students[3]._id,
        lesson: lessons.find((item) => item.title.includes("Cloud Architecture"))._id,
      },
      {
        content: "The prototyping tips were really actionable.",
        user: students[4]._id,
        lesson: lessons.find((item) => item.title.includes("Interactive Prototypes"))._id,
      },
    ];

    await Comment.create(commentEntries);

    console.log("Dummy data seeded successfully!");
    console.log("\nTest Accounts:");
    console.log("Students:");
    students.forEach((student) => console.log(`- ${student.email} / password123`));
    console.log("Instructors:");
    instructors.forEach((instructor) => console.log(`- ${instructor.email} / password123`));
  } catch (error) {
    console.error("Error seeding data:", error);
  } finally {
    mongoose.connection.close();
  }
};

connectDB().then(() => seedData());