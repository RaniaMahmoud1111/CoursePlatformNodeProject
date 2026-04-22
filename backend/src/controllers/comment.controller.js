const Lesson = require("../models/lesson.model");
const Comment = require("../models/comment.model");
const Enrollment = require("../models/enrollment.model");
const AppError = require("../utils/appError");
const asyncHandler = require("../middlewares/asyncHandler.middleware");

const createComment = asyncHandler(async (req, res) => {
  const { lessonId } = req.params;
  const { content } = req.body;

  const lesson = await Lesson.findById(lessonId);
  if (!lesson) {
    throw new AppError("Lesson not found", 404);
  }

  const enrollment = await Enrollment.findOne({
    student: req.user._id,
    course: lesson.course,
  });
  if (!enrollment) {
    throw new AppError("You must be enrolled in the course to comment on lessons", 403);
  }

  const comment = await Comment.create({
    user: req.user._id,
    lesson: lessonId,
    content,
  });

  return res.status(201).json({
    success: true,
    message: "Comment added successfully",
    data: comment,
  });
});

const getLessonComments = asyncHandler(async (req, res) => {
  const { lessonId } = req.params;

  const lesson = await Lesson.findById(lessonId);
  if (!lesson) {
    throw new AppError("Lesson not found", 404);
  }

  const comments = await Comment.find({ lesson: lessonId })
    .populate("user", "name email role")
    .sort({ createdAt: -1 });

  return res.status(200).json({
    success: true,
    results: comments.length,
    data: comments,
  });
});

module.exports = {
  createComment,
  getLessonComments,
};
