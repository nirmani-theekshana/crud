function StudentItem({ student, deleteStudent, editStudent }) {
  return (
    <div className="card">
      <div>
        <h3>{student.name}</h3>
        <p>{student.email}</p>
      </div>

      <div className="actions">
        <button onClick={() => editStudent(student)}>Edit</button>
        <button onClick={() => deleteStudent(student.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default StudentItem;