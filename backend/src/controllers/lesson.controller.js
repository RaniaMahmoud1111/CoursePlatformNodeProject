const Course = require("../models/course.model");
const Lesson = require("../models/lesson.model");
const AppError = require("../utils/appError");
const asyncHandler = require("../middlewares/asyncHandler.middleware");

const ensureCourseOwnership = async (courseId, userId) => {
  const course = await Course.findById(courseId);
  if (!course) {
    throw new AppError("Course not found", 404);
  }

  if (course.instructor.toString() !== userId.toString()) {
    throw new AppError("You can only manage lessons for your own courses", 403);
  }

  return course;
};

const createLesson = asyncHandler(async (req, res) => { 
  const { courseId } = req.params;
  const { title, content, order } = req.body;

  await ensureCourseOwnership(courseId, req.user._id);

  const lesson = await Lesson.create({
    title,
    content,
    order,
    course: courseId,
  });

  return res.status(201).json({
    success: true,
    message: "Lesson created successfully",
    data: lesson,
  });
});

const getLessonsByCourse = asyncHandler(async (req, res) => {
  const { courseId } = req.params;

  const course = await Course.findById(courseId);
  if (!course) {
    throw new AppError("Course not found", 404);
  }

  const lessons = await Lesson.find({ course: courseId }).sort({ order: 1 });

  return res.status(200).json({
    success: true,
    results: lessons.length,
    data: lessons,
  });
});

const updateLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findById(req.params.lessonId);
  if (!lesson) {
    throw new AppError("Lesson not found", 404);
  }

  await ensureCourseOwnership(lesson.course, req.user._id);

  const { title, content, order } = req.body;
  if (title !== undefined) lesson.title = title;
  if (content !== undefined) lesson.content = content;
  if (order !== undefined) lesson.order = order;

  await lesson.save();

  return res.status(200).json({
    success: true,
    message: "Lesson updated successfully",
    data: lesson,
  });
});

const deleteLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findById(req.params.lessonId);
  if (!lesson) {
    throw new AppError("Lesson not found", 404);
  }

  await ensureCourseOwnership(lesson.course, req.user._id);
  await lesson.deleteOne();

  return res.status(200).json({
    success: true,
    message: "Lesson deleted successfully",
  });
});

module.exports = {
  createLesson,
  getLessonsByCourse,
  updateLesson,
  deleteLesson,
};
