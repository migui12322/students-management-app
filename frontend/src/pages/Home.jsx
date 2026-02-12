import { useEffect, useState } from "react";
import { getStatistics } from "../services/api-service";
import "../styles/main.css";

function Home() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      const response = await getStatistics();
      setStats(response.data);
    } catch (error) {
      console.error("Error loading statistics:", error);
    }
  };

  if (!stats) return <p className="loading">Loading statistics...</p>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Academic Management System</h1>
        <p>Welcome! Manage and monitor student information efficiently.</p>
      </div>

      <div className="stats-grid">
        <div className="card">
          <h3>Total Students</h3>
          <p className="card-value">{stats.totalStudents}</p>
        </div>

        <div className="card">
          <h3>Average GPA</h3>
          <p className="card-value">
            {parseFloat(stats.averageGpa).toFixed(2)}
          </p>
        </div>
      </div>

      <div className="distribution-grid">
        <div className="card">
          <h3>Programs Distribution</h3>
          {stats.distributionByMajor.map((item) => (
            <div key={item.major} className="distribution-item">
              <span>{item.major}</span>
              <span>{item.count}</span>
            </div>
          ))}
        </div>

        <div className="card">
          <h3>Semester Distribution</h3>
          {stats.distributionBySemester.map((item) => (
            <div key={item.semester} className="distribution-item">
              <span>Semester {item.semester}</span>
              <span>{item.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;



