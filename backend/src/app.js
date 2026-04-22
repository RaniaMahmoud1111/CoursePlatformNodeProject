const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const app = express();

const authRoute = require("./routes/auth.route");
const courseRoute = require("./routes/course.route");
const lessonRoute = require("./routes/lesson.route");
const enrollmentRoute = require("./routes/enrollment.route");
const commentRoute = require("./routes/comment.route");
const notFoundMiddleware = require("./middlewares/notFound.middleware");
const errorHandlerMiddleware = require("./middlewares/errorHandler.middleware");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== "test") {
  app.use(morgan("dev"));
}

app.use("/api/auth", authRoute);
app.use("/api/courses", courseRoute);
app.use("/api", lessonRoute);
app.use("/api", enrollmentRoute);
app.use("/api", commentRoute);

app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

module.exports = app;
