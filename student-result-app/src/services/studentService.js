const STUDENTS_URL = "http://localhost:3001/students";

async function request(url, options) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}). Please try again.`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export async function getStudents() {
  const students = await request(STUDENTS_URL);

  if (!Array.isArray(students)) {
    throw new Error("The server returned an invalid student list.");
  }

  return students;
}

export function addStudent(student) {
  return request(STUDENTS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
}

export function updateStudent(id, student) {
  return request(`${STUDENTS_URL}/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
}

export function deleteStudent(id) {
  return request(`${STUDENTS_URL}/${encodeURIComponent(id)}`, {
    method: "DELETE"
  });
}
