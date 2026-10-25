import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyTeam } from "../services/api";
import "../styles/manager-dashboard.css";

function ManagerDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

const [team, setTeam] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [selectedEmployee, setSelectedEmployee] = useState(null);

useEffect(() => {
  const loadTeam = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMyTeam();

      setTeam(data.employees || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  loadTeam();
}, []);

  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  navigate("/login", { replace: true });
};

  return (
    <div className="dashboard-page">

      {selectedEmployee && (
  <div className="employee-modal-overlay">

    <div className="employee-modal">

      <div className="employee-modal-header">

        <div>
          <h2>Employee Details</h2>
          <p>Team member information</p>
        </div>

        <button
          className="close-employee-modal"
          onClick={() => setSelectedEmployee(null)}
        >
          ×
        </button>

      </div>


      <div className="employee-details">

        <div className="employee-detail-item">
          <span>Name</span>
          <strong>
            {selectedEmployee.name}
          </strong>
        </div>


        <div className="employee-detail-item">
          <span>Email</span>
          <strong>
            {selectedEmployee.email}
          </strong>
        </div>


        <div className="employee-detail-item">
          <span>Role</span>
          <strong>
            {selectedEmployee.role}
          </strong>
        </div>


        <div className="employee-detail-item">
          <span>Joined</span>
          <strong>
            {new Date(
              selectedEmployee.createdAt
            ).toLocaleDateString()}
          </strong>
        </div>

      </div>


      <div className="employee-modal-actions">

        <button
          onClick={() => setSelectedEmployee(null)}
        >
          Close
        </button>

      </div>

    </div>

  </div>
)}

      <header className="dashboard-header">
        <div>
          <h1>Jivanta-Lifesciences</h1>
          <p>Manager Dashboard</p>
        </div>

        <button onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main className="dashboard-content">

        <div className="welcome-card">
          <h2>Welcome, {user?.name}</h2>

          <p>
            You are logged in as{" "}
            <strong>{user?.role}</strong>.
          </p>
        </div>

        <div className="dashboard-grid">

          <div className="dashboard-card">
  <h3>My Team</h3>

  {loading && (
    <p>Loading team...</p>
  )}

  {error && (
    <p>{error}</p>
  )}

  {!loading && !error && team.length === 0 && (
    <p>No employees assigned to you.</p>
  )}

  {!loading && !error && team.length > 0 && (
    <>
      <p>
        Total Team Members: <strong>{team.length}</strong>
      </p>

      <div className="team-list">
        {team.map((employee) => (
          <div
  className="team-member"
  key={employee._id}
>
  <div className="team-member-info">
    <strong>{employee.name}</strong>
    <span>{employee.email}</span>
  </div>

  <button
    className="view-team-member"
    onClick={() => setSelectedEmployee(employee)}
  >
    View
  </button>
</div>
        ))}
      </div>
    </>
  )}
</div>

          <div
  className="dashboard-card"
  onClick={() => navigate("/manager/tasks")}
  style={{ cursor: "pointer" }}
>
  <h3>Tasks</h3>
  <p>Manage assigned tasks.</p>
</div>

          <div
  className="dashboard-card"
  onClick={() => navigate("/manager/reports")}
  style={{ cursor: "pointer" }}
>
  <h3>Reports</h3>
  <p>View team reports.</p>
</div>

        </div>

      </main>

    </div>
  );
}

export default ManagerDashboard;