import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  // Load saved students from localStorage or start with an empty array
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students_data");
    return saved ? JSON.parse(saved) : [];
  });

  const [editingStudent, setEditingStudent] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Save to localStorage whenever students list changes
  useEffect(() => {
    localStorage.setItem("students_data", JSON.stringify(students));
  }, [students]);

  // Add or Update Student
  const handleSaveStudent = (studentData) => {
    if (editingStudent) {
      setStudents(
        students.map((s) => (s.id === editingStudent.id ? { ...studentData, id: s.id } : s))
      );
      setEditingStudent(null);
    } else {
      const newStudent = {
        ...studentData,
        id: Date.now(),
      };
      setStudents([newStudent, ...students]);
    }
  };

  // Delete Student
  const handleDeleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete this student record?")) {
      setStudents(students.filter((student) => student.id !== id));
      if (editingStudent && editingStudent.id === id) {
        setEditingStudent(null);
      }
    }
  };

  // Filter students by search query
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.rollNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.course.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎓 Student Registration & Management</h1>
        <p>Manage student enrollments, records, and details seamlessly</p>
      </header>

      <main className="main-content">
        <section className="form-section">
          <StudentForm
            onSave={handleSaveStudent}
            editingStudent={editingStudent}
            onCancelEdit={() => setEditingStudent(null)}
            existingStudents={students}
          />
        </section>

        <section className="list-section">
          <div className="list-header">
            <h2>Registered Students ({filteredStudents.length})</h2>
            <input
              type="text"
              placeholder="Search by name, roll no, or course..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>

          <StudentList
            students={filteredStudents}
            onEdit={(student) => setEditingStudent(student)}
            onDelete={handleDeleteStudent}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
