const express = require("express");

const { protect } = require("../middlewares/auth.middleware");
const validateRequest = require("../middlewares/validation.middleware");
const { lessonIdValidation, createCommentValidation } = require("../validators/comment.validator");
const { createComment, getLessonComments } = require("../controllers/comment.controller");

const router = express.Router();

router
  .route("/lessons/:lessonId/comments")
  .get(lessonIdValidation, validateRequest, getLessonComments)
  .post(protect, createCommentValidation, validateRequest, createComment);

module.exports = router;
