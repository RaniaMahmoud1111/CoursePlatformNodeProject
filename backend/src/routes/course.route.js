const express = require("express");

const { protect, authorize } = require("../middlewares/auth.middleware");
const validateRequest = require("../middlewares/validation.middleware");
const {
  createCourseValidation,
  updateCourseValidation,
  getCourseByIdValidation,
  getCoursesValidation,
  rateCourseValidation,
} = require("../validators/course.validator");
const {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  rateCourse,
} = require("../controllers/course.controller");

const router = express.Router();

router
  .route("/")
  .get(getCoursesValidation, validateRequest, getCourses)
  .post(protect, authorize("instructor"), createCourseValidation, validateRequest, createCourse);

router
  .route("/:id")
  .get(getCourseByIdValidation, validateRequest, getCourseById)
  .patch(protect, authorize("instructor"), updateCourseValidation, validateRequest, updateCourse)
  .delete(protect, authorize("instructor"), getCourseByIdValidation, validateRequest, deleteCourse);

router.post(
  "/:id/rate",
  protect,
  authorize("student"),
  rateCourseValidation,
  validateRequest,
  rateCourse
);

module.exports = router;
