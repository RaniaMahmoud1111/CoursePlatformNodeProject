import apiClient from "./apiClient";

export async function fetchLessonComments(lessonId) {
  const { data } = await apiClient.get(`/lessons/${lessonId}/comments`);
  return data;
}

export async function createLessonComment(lessonId, content) {
  const { data } = await apiClient.post(`/lessons/${lessonId}/comments`, { content });
  return data;
}
