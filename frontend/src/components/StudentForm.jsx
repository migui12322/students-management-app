import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getStudents, createStudent, updateStudent } from "../services/api-service";

function StudentForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    first_name: "",
    last_name: "",
    email: "",
    major: "",
    semester: "",
    gpa: "",
    enrollment_date: "",
  });

  const isEdit = Boolean(id);

  // 🔹 Load data if it's an edit
  useEffect(() => {
    if (isEdit) {
      getStudents().then((res) => {
        const found = res.data.find((s) => s.id === parseInt(id));
        if (found) {
          // Convert semester and gpa to string for controlled inputs
          setStudent({
            ...found,
            semester: found.semester.toString(),
            gpa: found.gpa !== null ? found.gpa.toString() : "",
          });
        }
      });
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Prepare payload only with fields that exist in the table
    const payload = {
      first_name: student.first_name,
      last_name: student.last_name,
      email: student.email,
      major: student.major,
      semester: Number(student.semester),
      gpa: student.gpa ? Number(student.gpa) : null,
      enrollment_date: student.enrollment_date,
    };

    if (isEdit) {
      updateStudent(id, payload)
        .then(() => navigate("/students"))
        .catch(err => console.error("Error updating student:", err));
    } else {
      createStudent(payload)
        .then(() => navigate("/students"))
        .catch(err => console.error("Error creating student:", err));
    }
  };

  return (
    <div className="form-container">
      <h2>{isEdit ? "Edit Student" : "Create Student"}</h2>

      <form onSubmit={handleSubmit}>

        <input
          name="first_name"
          value={student.first_name}
          onChange={handleChange}
          placeholder="First Name"
          required
        />

        <input
          name="last_name"
          value={student.last_name}
          onChange={handleChange}
          placeholder="Last Name"
          required
        />

        <input
          type="email"
          name="email"
          value={student.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />

        <input
          name="major"
          value={student.major}
          onChange={handleChange}
          placeholder="Major"
          required
        />

        <input
          type="number"
          name="semester"
          value={student.semester}
          onChange={handleChange}
          min="1"
          max="12"
          required
        />

        <input
          type="number"
          step="0.1"
          min="0"
          max="4"
          name="gpa"
          value={student.gpa}
          onChange={handleChange}
        />

        <input
          type="date"
          name="enrollment_date"
          value={student.enrollment_date}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {isEdit ? "Update Student" : "Create Student"}
        </button>

        <button type="button" onClick={() => navigate("/students")}>
          Cancel
        </button>

      </form>
    </div>
  );
}

export default StudentForm;
