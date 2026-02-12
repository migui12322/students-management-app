import { Link } from "react-router-dom";

function Navigation() {
  return (
    <nav className="navbar">
      <h2 className="navbar-title">Academic System</h2>
      <ul className="navbar-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/students">Students</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
