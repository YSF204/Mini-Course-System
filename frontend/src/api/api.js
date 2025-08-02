const API_BASE = "http://localhost:8080/api";

function getAuthHeaders() {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}

// Authentication APIs
export async function login(email, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error("Login failed");
  return res.json();
}

export async function register(name, email, password) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
  if (!res.ok) throw new Error("Registration failed");
  return res.json();
}

// Course APIs
export async function fetchCourses() {
  const res = await fetch(`${API_BASE}/courses`);
  if (!res.ok) throw new Error("Failed to fetch courses");
  return res.json();
}

export async function fetchCourseById(courseId) {
  const res = await fetch(`${API_BASE}/courses/${courseId}`);
  if (!res.ok) throw new Error("Failed to fetch course");
  return res.json();
}

export async function createCourse(course) {
  const res = await fetch(`${API_BASE}/courses`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(course),
  });
  if (!res.ok) throw new Error("Failed to create course");
  return res.json();
}

export async function fetchInstructorCourses(instructorId) {
  const res = await fetch(`${API_BASE}/courses/instructor/${instructorId}`);
  if (!res.ok) throw new Error("Failed to fetch instructor courses");
  return res.json();
}

export async function assignInstructorToCourse(courseId, instructorId) {
  const res = await fetch(`${API_BASE}/courses/${courseId}/assign-instructor/${instructorId}`, {
    method: "PUT",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Failed to assign instructor to course");
  return res.json();
}

export async function updateCourse(courseId, course) {
  const res = await fetch(`${API_BASE}/courses/${courseId}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(course),
  });
  if (!res.ok) throw new Error("Failed to update course");
  return res.json();
}

export async function deleteCourse(courseId) {
  const res = await fetch(`${API_BASE}/courses/${courseId}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Failed to delete course");
  return { success: true };
}

// Enrollment APIs
export async function enrollInCourse(studentId, courseId) {
  const res = await fetch(`${API_BASE}/enrollments/enroll?studentId=${studentId}&courseId=${courseId}`, {
    method: "POST",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Failed to enroll");
  return res.json();
}

export async function getMyEnrollments(studentId) {
  const res = await fetch(`${API_BASE}/enrollments/student/${studentId}`, {
    headers: getAuthHeaders()
  });
  if (!res.ok) throw new Error("Failed to fetch enrollments");
  return res.json();
}

export async function unenrollFromCourse(studentId, courseId) {
  const res = await fetch(`${API_BASE}/enrollments/unenroll?studentId=${studentId}&courseId=${courseId}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Failed to unenroll");
  return { success: true };
}

// Course Content APIs
export async function uploadContent(courseId, title, type, url) {
  const res = await fetch(`${API_BASE}/contents/upload?courseId=${courseId}&title=${title}&type=${type}&url=${url}`, {
    method: "POST",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Failed to upload content");
  return res.json();
}

export async function getCourseContent(courseId) {
  const res = await fetch(`${API_BASE}/contents/course/${courseId}`, {
    headers: getAuthHeaders()
  });
  if (!res.ok) throw new Error("Failed to fetch course content");
  return res.json();
}

// User Management APIs
export async function fetchAllUsers() {
  const res = await fetch(`${API_BASE}/users`, {
    headers: getAuthHeaders()
  });
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
}

export async function updateUserRole(userId, newRole) {
  const res = await fetch(`${API_BASE}/users/${userId}/role`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify({ role: newRole }),
  });
  if (!res.ok) throw new Error("Failed to update user role");
  return res.json();
}

export async function deleteUser(userId) {
  const res = await fetch(`${API_BASE}/users/${userId}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Failed to delete user");
  return { success: true };
}

// Additional Quiz APIs
export async function startQuizAttempt(quizId, studentId) {
  const res = await fetch(`${API_BASE}/quizzes/${quizId}/start?studentId=${studentId}`, {
    method: "POST",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Failed to start quiz attempt");
  return res.json();
}

export async function addOptionToQuestion(questionId, option) {
  const res = await fetch(`${API_BASE}/quizzes/questions/${questionId}/options`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(option),
  });
  if (!res.ok) throw new Error("Failed to add option to question");
  return res.json();
}
