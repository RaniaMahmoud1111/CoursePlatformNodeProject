const { body, param } = require("express-validator");

const lessonIdValidation = [param("lessonId").isMongoId().withMessage("Lesson id must be a valid id")];

const createCommentValidation = [
  ...lessonIdValidation,
  body("content").trim().notEmpty().withMessage("Comment content is required"),
];

module.exports = {
  lessonIdValidation,
  createCommentValidation,
};
