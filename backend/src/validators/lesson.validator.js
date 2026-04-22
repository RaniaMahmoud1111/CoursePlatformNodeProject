const { body, param } = require("express-validator");

const createLessonValidation = [
  param("courseId").isMongoId().withMessage("Course id must be a valid id"),
  body("title").trim().isLength({ min: 3 }).withMessage("Title must be at least 3 characters"),
  body("content")
    .trim()
    .isLength({ min: 10 })
    .withMessage("Content must be at least 10 characters"),
  body("order").isInt({ min: 1 }).withMessage("Order must be a positive integer"),
];

const getLessonsValidation = [param("courseId").isMongoId().withMessage("Course id must be a valid id")];

const updateLessonValidation = [
  param("lessonId").isMongoId().withMessage("Lesson id must be a valid id"),
  body("title")
    .optional()
    .trim()
    .isLength({ min: 3 })
    .withMessage("Title must be at least 3 characters"),
  body("content")
    .optional()
    .trim()
    .isLength({ min: 10 })
    .withMessage("Content must be at least 10 characters"),
  body("order").optional().isInt({ min: 1 }).withMessage("Order must be a positive integer"),
];

module.exports = {
  createLessonValidation,
  getLessonsValidation,
  updateLessonValidation,
};
