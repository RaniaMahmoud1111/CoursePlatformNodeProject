import apiClient from "./apiClient";

export async function fetchMyEnrollments() {
  const { data } = await apiClient.get("/enrollments/me");
  return data;
}

export async function completeLesson(courseId, lessonId) {
  const { data } = await apiClient.patch(`/courses/${courseId}/lessons/${lessonId}/complete`);
  return data;
}
