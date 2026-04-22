import apiClient from "./apiClient";

export async function fetchCourses(params) {
  const { data } = await apiClient.get("/courses", { params });
  return data;
}

export async function fetchCourseDetails(courseId) {
  const { data } = await apiClient.get(`/courses/${courseId}`);
  return data;
}

export async function enrollInCourse(courseId) {
  const { data } = await apiClient.post(`/courses/${courseId}/enroll`);
  return data;
}

export async function fetchInstructorCourses(instructorId) {
  const { data } = await apiClient.get("/courses", {
    params: { instructor: instructorId, limit: 50 },
  });
  return data;
}
