import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

function App() {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);

  // Add or Update Student
  const saveStudent = (student) => {
    if (student.id) {
      // Update
      setStudents(
        students.map((s) => (s.id === student.id ? student : s))
      );
    } else {
      // Add
      student.id = Date.now();
      setStudents([...students, student]);
    }
    setEditStudent(null);
  };

  // Delete
  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  // Edit
  const editStudentHandler = (student) => {
    setEditStudent(student);
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <StudentForm
        saveStudent={saveStudent}
        editStudent={editStudent}
      />

      <StudentList
        students={students}
        deleteStudent={deleteStudent}
        editStudent={editStudentHandler}
      />
    </div>
  );
}

export default App;