import apiClient from "./apiClient";

export async function fetchLessonDetails(lessonId) {
  const { data } = await apiClient.get(`/lessons/${lessonId}`);
  return data;
}

export async function markLessonCompleted(courseId, lessonId) {
  const { data } = await apiClient.patch(`/courses/${courseId}/lessons/${lessonId}/complete`);
  return data;
}