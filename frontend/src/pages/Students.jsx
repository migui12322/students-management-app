import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStudents, deleteStudent } from "../services/api-service";
import StudentList from "../components/StudentList";

function Students() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedMajor, setSelectedMajor] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const studentsPerPage = 5;

  const loadStudents = () => {
    getStudents().then((response) => {
      setStudents(response.data);
    });
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      deleteStudent(id).then(() => {
        loadStudents();
      });
    }
  };

  /* ================= SEARCH + FILTER ================= */

  const filteredStudents = students.filter((student) => {
    const fullName = `${student.first_name} ${student.last_name}`.toLowerCase();
    const matchesSearch = fullName.includes(search.toLowerCase());
    const matchesMajor = selectedMajor ? student.major === selectedMajor : true;
    return matchesSearch && matchesMajor;
  });

  /* ================= PAGINATION ================= */

  const indexOfLast = currentPage * studentsPerPage;
  const indexOfFirst = indexOfLast - studentsPerPage;
  const currentStudents = filteredStudents.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);

  return (
    <div className="dashboard-container">
      <h2>Student Management</h2>

      {/* 🆕 NEW STUDENT BUTTON */}
      <div style={{ marginBottom: "1rem" }}>
        <button
          onClick={() => navigate("/students/create")}
          style={{
            backgroundColor: "#2563eb",
            color: "white",
            padding: "0.5rem 1rem",
            borderRadius: "5px",
            border: "none",
            cursor: "pointer",
          }}
        >
          New Student
        </button>
      </div>

      {/* 🔎 SEARCH + FILTER */}
      <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          value={selectedMajor}
          onChange={(e) => {
            setSelectedMajor(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Majors</option>
          {[...new Set(students.map((s) => s.major))].map((major) => (
            <option key={major} value={major}>
              {major}
            </option>
          ))}
        </select>
      </div>

      {/* 📋 TABLE */}
      <StudentList students={currentStudents} onDelete={handleDelete} />

      {/* 📄 PAGINATION */}
      <div style={{ marginTop: "1rem" }}>
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </button>

        <span style={{ margin: "0 1rem" }}>
          Page {currentPage} of {totalPages || 1}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Students;

