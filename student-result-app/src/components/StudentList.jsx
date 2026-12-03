function StudentList({
  students,
  loading,
  error,
  onLoad,
  onAdd,
  onEdit,
  onDelete,
  onView
}) {
  return (
    <section className="panel" aria-labelledby="student-list-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">STUDENT DIRECTORY</p>
          <h2 id="student-list-title">All students</h2>
          <p className="muted">
            Load the latest records from your student database.
          </p>
        </div>
        <div className="heading-actions">
          <button
            className="button button-secondary"
            type="button"
            onClick={onLoad}
            disabled={loading}
          >
            {loading ? "Loading..." : "Load students"}
          </button>
          <button className="button button-primary" type="button" onClick={onAdd}>
            <span aria-hidden="true">+</span> Add student
          </button>
        </div>
      </div>

      {error && (
        <p className="message message-error" role="alert">
          {error}
        </p>
      )}

      {students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon" aria-hidden="true">↗</div>
          <h3>No student records loaded</h3>
          <p>Load students from the server, or add your first student.</p>
          <button
            className="button button-secondary"
            type="button"
            onClick={onLoad}
            disabled={loading}
          >
            {loading ? "Loading..." : "Load students"}
          </button>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Student</th>
                <th scope="col">Section</th>
                <th scope="col">Marks</th>
                <th scope="col">Grade</th>
                <th scope="col" className="actions-heading">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>
                    <div className="student-name">
                      <span className="avatar" aria-hidden="true">
                        {student.name.charAt(0).toUpperCase()}
                      </span>
                      <span>{student.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className="section-tag">{student.section}</span>
                  </td>
                  <td>{student.marks}<span className="marks-total"> / 100</span></td>
                  <td><span className="grade-tag">{student.grade}</span></td>
                  <td>
                    <div className="row-actions">
                      <button
                        className="text-button"
                        type="button"
                        onClick={() => onView(student)}
                        aria-label={`View ${student.name}'s details`}
                      >
                        View
                      </button>
                      <button
                        className="text-button"
                        type="button"
                        onClick={() => onEdit(student)}
                        aria-label={`Edit ${student.name}`}
                      >
                        Edit
                      </button>
                      <button
                        className="text-button text-button-danger"
                        type="button"
                        onClick={() => onDelete(student)}
                        aria-label={`Delete ${student.name}`}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentList;
