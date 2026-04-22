const Course = require("../models/course.model");
const Lesson = require("../models/lesson.model");
const Enrollment = require("../models/enrollment.model");
const Rating = require("../models/rating.model");
const AppError = require("../utils/appError");
const asyncHandler = require("../middlewares/asyncHandler.middleware");

const createCourse = asyncHandler(async (req, res) => {
  const { title, description, category } = req.body;

  const course = await Course.create({
    title,
    description,
    category,
    instructor: req.user._id,
  });

  return res.status(201).json({
    success: true,
    message: "Course created successfully",
    data: course,
  });
});

const getCourses = asyncHandler(async (req, res) => {
  const page = Number.parseInt(req.query.page, 10) || 1;
  const limit = Number.parseInt(req.query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const filter = {};
  if (req.query.category) {
    filter.category = req.query.category;
  }
  if (req.query.search) {
    filter.$or = [
      { title: { $regex: req.query.search, $options: "i" } },
      { description: { $regex: req.query.search, $options: "i" } },
    ];
  }
  if (req.query.instructor) {
    filter.instructor = req.query.instructor;
  }

  const [courses, total] = await Promise.all([
    Course.find(filter)
      .populate("instructor", "name email role")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Course.countDocuments(filter),
  ]);

  return res.status(200).json({
    success: true,
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
    results: courses.length,
    data: courses,
  });
});

const getCourseById = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id).populate("instructor", "name email role");
  if (!course) {
    throw new AppError("Course not found", 404);
  }

  const lessons = await Lesson.find({ course: course._id }).sort({ order: 1 });

  return res.status(200).json({
    success: true,
    data: {
      course,
      lessons,
    },
  });
});

const updateCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) {
    throw new AppError("Course not found", 404);
  }

  if (course.instructor.toString() !== req.user._id.toString()) {
    throw new AppError("You can only update your own courses", 403);
  }

  const { title, description, category } = req.body;
  if (title !== undefined) course.title = title;
  if (description !== undefined) course.description = description;
  if (category !== undefined) course.category = category;

  await course.save();

  return res.status(200).json({
    success: true,
    message: "Course updated successfully",
    data: course,
  });
});

const deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) {
    throw new AppError("Course not found", 404);
  }

  if (course.instructor.toString() !== req.user._id.toString()) {
    throw new AppError("You can only delete your own courses", 403);
  }

  await Lesson.deleteMany({ course: course._id });
  await course.deleteOne();

  return res.status(200).json({
    success: true,
    message: "Course deleted successfully",
  });
});

const rateCourse = asyncHandler(async (req, res) => {
  const { id: courseId } = req.params;
  const { value } = req.body;

  const course = await Course.findById(courseId);
  if (!course) {
    throw new AppError("Course not found", 404);
  }

  // Student must be enrolled to rate
  const enrollment = await Enrollment.findOne({
    student: req.user._id,
    course: courseId,
  });
  if (!enrollment) {
    throw new AppError("You must be enrolled in this course to rate it", 403);
  }

  // Upsert: allow re-rating
  const existing = await Rating.findOne({ user: req.user._id, course: courseId });
  if (existing) {
    existing.value = value;
    await existing.save();
  } else {
    await Rating.create({ user: req.user._id, course: courseId, value });
  }

  // Recalculate average and count from all ratings
  const allRatings = await Rating.find({ course: courseId });
  const avg = allRatings.reduce((sum, r) => sum + r.value, 0) / allRatings.length;
  course.ratingsAverage = Math.round(avg * 10) / 10;
  course.ratingsCount = allRatings.length;
  await course.save();

  return res.status(200).json({
    success: true,
    message: "Course rated successfully",
    data: {
      ratingsAverage: course.ratingsAverage,
      ratingsCount: course.ratingsCount,
    },
  });
});

module.exports = {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  rateCourse,
};
