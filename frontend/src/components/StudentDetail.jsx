import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getStudents, deleteStudent } from "../services/api-service";

function StudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    getStudents().then((res) => {
      const found = res.data.find((s) => s.id === parseInt(id));
      setStudent(found);
    });
  }, [id]);

  if (!student) {
    return <p>Loading student data...</p>;
  }

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      deleteStudent(student.id).then(() => {
        navigate("/students");
      });
    }
  };

  return (
    <div className="detail-card">
      <h3>Student Detail</h3>

      <p><strong>Name:</strong> {student.first_name} {student.last_name}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Major:</strong> {student.major}</p>
      <p><strong>Semester:</strong> {student.semester}</p>
      <p><strong>GPA:</strong> {student.gpa || "N/A"}</p>
      <p><strong>Enrollment Date:</strong> {student.enrollment_date}</p>
      <p><strong>Phone:</strong> {student.phone_number || "N/A"}</p>

      <div className="actions">
        <button onClick={() => navigate(`/students/edit/${student.id}`)}>
          Edit
        </button>

        <button onClick={handleDelete}>
          Delete
        </button>

        <button onClick={() => navigate("/students")}>
          Back
        </button>
      </div>
    </div>
  );
}

export default StudentDetail;

