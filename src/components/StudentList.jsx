import React from "react";

function StudentList({ students, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="card empty-state">
        <p>No student records found. Add a new student using the form!</p>
      </div>
    );
  }

  return (
    <div className="table-responsive card">
      <table className="student-table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Course</th>
            <th>Email & Phone</th>
            <th>Gender</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <span className="badge">{student.rollNo}</span>
              </td>
              <td className="font-bold">{student.name}</td>
              <td>{student.course}</td>
              <td>
                <div>{student.email}</div>
                <small className="text-muted">{student.phone}</small>
              </td>
              <td>{student.gender}</td>
              <td>
                <div className="action-buttons">
                  <button
                    className="btn-icon btn-edit"
                    onClick={() => onEdit(student)}
                    title="Edit"
                  >
                    Edit
                  </button>
                  <button
                    className="btn-icon btn-delete"
                    onClick={() => onDelete(student.id)}
                    title="Delete"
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
  );
}

export default StudentList;
