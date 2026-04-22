const { param } = require("express-validator");

const enrollValidation = [param("courseId").isMongoId().withMessage("Course id must be a valid id")];

const completeLessonValidation = [
  param("courseId").isMongoId().withMessage("Course id must be a valid id"),
  param("lessonId").isMongoId().withMessage("Lesson id must be a valid id"),
];

module.exports = {
  enrollValidation,
  completeLessonValidation,
};
