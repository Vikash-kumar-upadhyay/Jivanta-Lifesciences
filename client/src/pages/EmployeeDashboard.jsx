import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyTasks } from "../services/api";
import "../styles/employee-dashboard.css";

function EmployeeDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [tasks, setTasks] = useState([]);
  const [loadingTasks, setLoadingTasks] = useState(true);

  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  navigate("/login", { replace: true });
};

  // ==========================================
  // LOAD EMPLOYEE TASKS
  // ==========================================

  useEffect(() => {
    const loadTasks = async () => {
      try {
        setLoadingTasks(true);

        const data = await getMyTasks();

        setTasks(data.tasks || []);
      } catch (error) {
        console.error("Failed to load employee tasks:", error);
      } finally {
        setLoadingTasks(false);
      }
    };

    loadTasks();
  }, []);


  // ==========================================
  // TASK STATISTICS
  // ==========================================

  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "in-progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;


  return (
    <div className="dashboard-page">

      {/* =====================================
          HEADER
      ====================================== */}

      <header className="dashboard-header">

        <div>
          <h1>Jivanta-Lifesciences</h1>
          <p>Employee Dashboard</p>
        </div>

        <button onClick={handleLogout}>
          Logout
        </button>

      </header>


      <main className="dashboard-content">

        {/* =====================================
            WELCOME
        ====================================== */}

        <div className="welcome-card">

          <h2>
            Welcome, {user?.name}
          </h2>

          <p>
            You are logged in as{" "}
            <strong>{user?.role}</strong>.
          </p>

        </div>


        {/* =====================================
            TASK SUMMARY
        ====================================== */}

        <div className="dashboard-grid">

          <div className="dashboard-card">

            <h3>
              Total Tasks
            </h3>

            <h2>
              {loadingTasks ? "..." : totalTasks}
            </h2>

            <p>
              Tasks assigned to you.
            </p>

          </div>


          <div className="dashboard-card">

            <h3>
              Pending
            </h3>

            <h2>
              {loadingTasks ? "..." : pendingTasks}
            </h2>

            <p>
              Tasks waiting to start.
            </p>

          </div>


          <div className="dashboard-card">

            <h3>
              In Progress
            </h3>

            <h2>
              {loadingTasks ? "..." : inProgressTasks}
            </h2>

            <p>
              Tasks currently active.
            </p>

          </div>


          <div className="dashboard-card">

            <h3>
              Completed
            </h3>

            <h2>
              {loadingTasks ? "..." : completedTasks}
            </h2>

            <p>
              Successfully completed.
            </p>

          </div>

        </div>


        {/* =====================================
            NAVIGATION
        ====================================== */}

        <div className="dashboard-grid">

          <div
            className="dashboard-card"
            onClick={() =>
              navigate("/employee/tasks")
            }
            style={{ cursor: "pointer" }}
          >

            <h3>
              Tasks
            </h3>

            <p>
              View your assigned tasks.
            </p>

          </div>


          <div
            className="dashboard-card"
            onClick={() =>
              navigate("/employee/profile")
            }
            style={{ cursor: "pointer" }}
          >

            <h3>
              My Profile
            </h3>

            <p>
              View your profile information.
            </p>

          </div>

        </div>

      </main>

    </div>
  );
}

export default EmployeeDashboard;