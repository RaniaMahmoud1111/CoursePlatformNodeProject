const { body, query, param } = require("express-validator");

const objectIdRule = (field, label) =>
  param(field).isMongoId().withMessage(`${label} must be a valid id`);

const createCourseValidation = [
  body("title").trim().isLength({ min: 3 }).withMessage("Title must be at least 3 characters"),
  body("description")
    .trim()
    .isLength({ min: 10 })
    .withMessage("Description must be at least 10 characters"),
  body("category").optional().trim().notEmpty().withMessage("Category cannot be empty"),
];

const updateCourseValidation = [
  objectIdRule("id", "Course id"),
  body("title")
    .optional()
    .trim()
    .isLength({ min: 3 })
    .withMessage("Title must be at least 3 characters"),
  body("description")
    .optional()
    .trim()
    .isLength({ min: 10 })
    .withMessage("Description must be at least 10 characters"),
  body("category").optional().trim().notEmpty().withMessage("Category cannot be empty"),
];

const getCourseByIdValidation = [objectIdRule("id", "Course id")];

const getCoursesValidation = [
  query("page").optional().isInt({ min: 1 }).withMessage("Page must be a positive integer"),
  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("Limit must be between 1 and 100"),
  query("category").optional().trim(),
  query("search").optional().trim(),
];

const rateCourseValidation = [
  objectIdRule("id", "Course id"),
  body("value")
    .notEmpty().withMessage("Rating value is required")
    .isInt({ min: 1, max: 5 }).withMessage("Rating must be an integer between 1 and 5"),
];

module.exports = {
  createCourseValidation,
  updateCourseValidation,
  getCourseByIdValidation,
  getCoursesValidation,
  rateCourseValidation,
};
