import StudentItem from "./StudentItem";

function StudentList({ students, deleteStudent, editStudent }) {
  return (
    <div className="list">
      {students.length === 0 ? (
        <p>No students found</p>
      ) : (
        students.map((student) => (
          <StudentItem
            key={student.id}
            student={student}
            deleteStudent={deleteStudent}
            editStudent={editStudent}
          />
        ))
      )}
    </div>
  );
}

export default StudentList;