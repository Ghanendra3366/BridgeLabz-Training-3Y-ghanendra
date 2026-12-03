import { useState } from "react";
import StudentDetails from "./components/StudentDetails";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import {
  addStudent,
  deleteStudent,
  getStudents,
  updateStudent
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleLoadStudents() {
    setLoading(true);
    setError("");

    try {
      const loadedStudents = await getStudents();
      setStudents(loadedStudents);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveStudent(studentData) {
    setSubmitting(true);
    setError("");

    try {
      if (mode === "edit" && selectedStudent) {
        await updateStudent(selectedStudent.id, studentData);
        window.alert("Student updated successfully. Load students to refresh the list.");
      } else {
        await addStudent(studentData);
        window.alert("Student added successfully. Load students to refresh the list.");
      }

      setMode("list");
      setSelectedStudent(null);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteStudent(student) {
    const confirmed = window.confirm(`Delete ${student.name}'s record?`);
    if (!confirmed) {
      return;
    }

    setError("");

    try {
      await deleteStudent(student.id);
      window.alert("Student deleted successfully. Load students to refresh the list.");
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  function handleAddStudent() {
    setError("");
    setSelectedStudent(null);
    setMode("add");
  }

  function handleEditStudent(student) {
    setError("");
    setSelectedStudent(student);
    setMode("edit");
  }

  function handleCancelForm() {
    setError("");
    setSelectedStudent(null);
    setMode("list");
  }

  const averageMarks =
    students.length === 0
      ? "—"
      : Math.round(
          students.reduce((total, student) => total + Number(student.marks), 0) /
            students.length
        );

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Student results home">
          <span className="brand-mark" aria-hidden="true">S</span>
          <span>class<span className="brand-light">room</span></span>
        </a>
        <span className="topbar-label">STUDENT MANAGEMENT</span>
      </header>

      <div className="page-content">
        <div className="welcome-row">
          <div>
            <p className="eyebrow">ACADEMIC OVERVIEW</p>
            <h1>Student results</h1>
            <p className="welcome-copy">
              Keep track of your students and their academic progress.
            </p>
          </div>
        </div>

        <section className="summary-grid" aria-label="Student summary">
          <div className="summary-card">
            <span className="summary-icon summary-icon-violet" aria-hidden="true">◎</span>
            <div>
              <span className="summary-label">Students loaded</span>
              <strong>{students.length}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon summary-icon-green" aria-hidden="true">↗</span>
            <div>
              <span className="summary-label">Average marks</span>
              <strong>{averageMarks}{averageMarks === "—" ? "" : "%"}</strong>
            </div>
          </div>
        </section>

        {mode === "list" && (
          <StudentList
            students={students}
            loading={loading}
            error={error}
            onLoad={handleLoadStudents}
            onAdd={handleAddStudent}
            onEdit={handleEditStudent}
            onDelete={handleDeleteStudent}
            onView={(student) => {
              setSelectedStudent(student);
              setMode("details");
            }}
          />
        )}

        {(mode === "add" || mode === "edit") && (
          <StudentForm
            key={mode === "edit" ? selectedStudent.id : "new-student"}
            student={mode === "edit" ? selectedStudent : null}
            submitting={submitting}
            error={error}
            onSubmit={handleSaveStudent}
            onCancel={handleCancelForm}
          />
        )}

        {mode === "details" && selectedStudent && (
          <StudentDetails
            student={selectedStudent}
            onBack={() => setMode("list")}
            onEdit={handleEditStudent}
          />
        )}
      </div>
      <footer className="footer">A simple way to manage student outcomes.</footer>
    </main>
  );
}

export default App;
