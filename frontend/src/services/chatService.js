import apiClient from "./apiClient";

export async function sendChatMessage(message, courseId) {
  const { data } = await apiClient.post("/chat", { message, courseId });
  return data;
}
