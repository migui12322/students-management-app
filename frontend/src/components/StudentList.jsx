import { useNavigate } from "react-router-dom";

function StudentList({ students, onDelete }) {
  const navigate = useNavigate();

  return (
    <table>
      <thead>
        <tr>
          <th>Full Name</th>
          <th>Email</th>
          <th>Major</th>
          <th>Semester</th>
          <th>GPA</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student) => (
          <tr key={student.id}>
            <td>
              {student.first_name} {student.last_name}
            </td>
            <td>{student.email}</td>
            <td>{student.major}</td>
            <td>{student.semester}</td>
            <td>{student.gpa || "N/A"}</td>
            <td>
              <button onClick={() => navigate(`/students/${student.id}`)}>
                View
              </button>

              <button
                onClick={() =>
                  navigate(`/students/edit/${student.id}`)
                }
              >
                Edit
              </button>

              <button onClick={() => onDelete(student.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentList;
