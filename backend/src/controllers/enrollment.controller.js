const Course = require("../models/course.model");
const Lesson = require("../models/lesson.model");
const Enrollment = require("../models/enrollment.model");
const AppError = require("../utils/appError");
const asyncHandler = require("../middlewares/asyncHandler.middleware");

const enrollInCourse = asyncHandler(async (req, res) => {
  const { courseId } = req.params;

  const course = await Course.findById(courseId);
  if (!course) {
    throw new AppError("Course not found", 404);
  }

  const existingEnrollment = await Enrollment.findOne({
    student: req.user._id,
    course: courseId,
  });
  if (existingEnrollment) {
    throw new AppError("You are already enrolled in this course", 409);
  }

  const enrollment = await Enrollment.create({
    student: req.user._id,
    course: courseId,
  });

  return res.status(201).json({
    success: true,
    message: "Enrolled in course successfully",
    data: enrollment,
  });
});

const getMyEnrollments = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({ student: req.user._id })
    .populate({
      path: "course",
      populate: {
        path: "instructor",
        select: "name email role",
      },
    })
    .sort({ createdAt: -1 });

  return res.status(200).json({
    success: true,
    results: enrollments.length,
    data: enrollments,
  });
});

const markLessonCompleted = asyncHandler(async (req, res) => {
  const { courseId, lessonId } = req.params;

  const lesson = await Lesson.findById(lessonId);
  if (!lesson || lesson.course.toString() !== courseId) {
    throw new AppError("Lesson not found in this course", 404);
  }

  const enrollment = await Enrollment.findOne({
    student: req.user._id,
    course: courseId,
  });
  if (!enrollment) {
    throw new AppError("You must enroll in this course first", 403);
  }

  const lessonAlreadyCompleted = enrollment.completedLessons.some(
    (completedLessonId) => completedLessonId.toString() === lessonId
  );

  if (!lessonAlreadyCompleted) {
    enrollment.completedLessons.push(lessonId);
  }

  const totalLessons = await Lesson.countDocuments({ course: courseId });
  enrollment.progress =
    totalLessons > 0 ? Math.round((enrollment.completedLessons.length / totalLessons) * 100) : 0;

  await enrollment.save();

  return res.status(200).json({
    success: true,
    message: "Lesson marked as completed",
    data: enrollment,
  });
});

module.exports = {
  enrollInCourse,
  getMyEnrollments,
  markLessonCompleted,
};
