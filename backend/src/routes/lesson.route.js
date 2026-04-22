const express = require("express");

const { protect, authorize } = require("../middlewares/auth.middleware");
const validateRequest = require("../middlewares/validation.middleware");
const {
  createLessonValidation,
  getLessonsValidation,
  updateLessonValidation,
} = require("../validators/lesson.validator");
const {
  createLesson,
  getLessonsByCourse,
  updateLesson,
  deleteLesson,
} = require("../controllers/lesson.controller");

const router = express.Router();

router
  .route("/courses/:courseId/lessons")
  .get(getLessonsValidation, validateRequest, getLessonsByCourse)
  .post(
    protect,
    authorize("instructor"),
    createLessonValidation,
    validateRequest,
    createLesson
  );

router
  .route("/lessons/:lessonId")
  .patch(protect, authorize("instructor"), updateLessonValidation, validateRequest, updateLesson)
  .delete(protect, authorize("instructor"), updateLessonValidation, validateRequest, deleteLesson);

module.exports = router;
