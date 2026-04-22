const express = require("express");

const { protect, authorize } = require("../middlewares/auth.middleware");
const validateRequest = require("../middlewares/validation.middleware");
const {
  enrollValidation,
  completeLessonValidation,
} = require("../validators/enrollment.validator");
const {
  enrollInCourse,
  getMyEnrollments,
  markLessonCompleted,
} = require("../controllers/enrollment.controller");

const router = express.Router();

router.post(
  "/courses/:courseId/enroll",
  protect,
  authorize("student"),
  enrollValidation,
  validateRequest,
  enrollInCourse
);
router.get("/enrollments/me", protect, authorize("student"), getMyEnrollments);
router.patch(
  "/courses/:courseId/lessons/:lessonId/complete",
  protect,
  authorize("student"),
  completeLessonValidation,
  validateRequest,
  markLessonCompleted
);

module.exports = router;
