import { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

// ✅ Import API functions
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./api";

function App() {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);

  // ✅ Load data from backend when app loads
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await getStudents();
      setStudents(res.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  // ✅ Add or Update Student (API)
  const saveStudent = async (student) => {
    try {
      if (student.id) {
        // Update
        await updateStudent(student.id, student);
      } else {
        // Add
        await addStudent(student);
      }

      fetchStudents(); // refresh list
      setEditStudent(null);
    } catch (error) {
      console.error("Error saving student:", error);
    }
  };

  // ✅ Delete Student (API)
  const deleteStudentHandler = async (id) => {
    try {
      await deleteStudent(id);
      fetchStudents(); // refresh list
    } catch (error) {
      console.error("Error deleting student:", error);
    }
  };

  // ✅ Edit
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
        deleteStudent={deleteStudentHandler}
        editStudent={editStudentHandler}
      />
    </div>
  );
}

export default App;