import { useState } from "react";

function StudentForm({ student, submitting, error, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: student ? student.name : "",
    section: student ? student.section : "",
    marks: student ? student.marks : "",
    grade: student ? student.grade : ""
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      name: formData.name.trim(),
      section: formData.section.trim(),
      marks: Number(formData.marks),
      grade: formData.grade.trim()
    });
  }

  return (
    <section className="panel form-panel" aria-labelledby="student-form-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">{student ? "UPDATE RECORD" : "NEW RECORD"}</p>
          <h2 id="student-form-title">
            {student ? "Edit student" : "Add a student"}
          </h2>
          <p className="muted">
            Enter the student’s details and result below.
          </p>
        </div>
      </div>

      {error && (
        <p className="message message-error" role="alert">
          {error}
        </p>
      )}

      <form className="student-form" onSubmit={handleSubmit}>
        <label>
          Student name
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Maya Chen"
            autoComplete="name"
            required
          />
        </label>
        <label>
          Section
          <input
            name="section"
            type="text"
            value={formData.section}
            onChange={handleChange}
            placeholder="e.g. A"
            required
          />
        </label>
        <label>
          Marks <span className="label-hint">(out of 100)</span>
          <input
            name="marks"
            type="number"
            value={formData.marks}
            onChange={handleChange}
            min="0"
            max="100"
            step="any"
            placeholder="e.g. 86"
            required
          />
        </label>
        <label>
          Grade
          <input
            name="grade"
            type="text"
            value={formData.grade}
            onChange={handleChange}
            placeholder="e.g. A"
            required
          />
        </label>
        <div className="form-actions">
          <button
            className="button button-secondary"
            type="button"
            onClick={onCancel}
            disabled={submitting}
          >
            Cancel
          </button>
          <button className="button button-primary" type="submit" disabled={submitting}>
            {submitting ? "Saving..." : student ? "Save changes" : "Add student"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
