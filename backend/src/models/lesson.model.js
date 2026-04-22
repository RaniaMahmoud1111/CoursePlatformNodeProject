const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Lesson title is required"],
      trim: true,
      minlength: [3, "Lesson title must be at least 3 characters"],
      maxlength: [120, "Lesson title cannot exceed 120 characters"],
    },
    content: {
      type: String,
      required: [true, "Lesson content is required"],
      trim: true,
      minlength: [10, "Lesson content must be at least 10 characters"],
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },
    order: {
      type: Number,
      required: [true, "Lesson order is required"],
      min: [1, "Lesson order must start from 1"],
    },
  },
  {
    timestamps: true,
  }
);

lessonSchema.index({ course: 1, order: 1 }, { unique: true });

const Lesson = mongoose.model("Lesson", lessonSchema);

module.exports = Lesson;
