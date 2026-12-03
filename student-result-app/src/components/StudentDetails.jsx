function StudentDetails({ student, onBack, onEdit }) {
  return (
    <section className="panel details-panel" aria-labelledby="student-details-title">
      <button className="back-button" type="button" onClick={onBack}>
        <span aria-hidden="true">←</span> Back to students
      </button>
      <div className="details-header">
        <span className="avatar avatar-large" aria-hidden="true">
          {student.name.charAt(0).toUpperCase()}
        </span>
        <div>
          <p className="eyebrow">STUDENT RESULT</p>
          <h2 id="student-details-title">{student.name}</h2>
          <p className="muted">Section {student.section}</p>
        </div>
        <button
          className="button button-secondary details-edit"
          type="button"
          onClick={() => onEdit(student)}
        >
          Edit student
        </button>
      </div>

      <div className="result-cards">
        <div className="result-card">
          <span className="result-label">Marks</span>
          <strong>{student.marks}<span> / 100</span></strong>
        </div>
        <div className="result-card">
          <span className="result-label">Grade</span>
          <strong className="detail-grade">{student.grade}</strong>
        </div>
        <div className="result-card">
          <span className="result-label">Section</span>
          <strong>{student.section}</strong>
        </div>
      </div>
    </section>
  );
}

export default StudentDetails;
