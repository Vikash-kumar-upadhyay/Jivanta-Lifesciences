import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getManagerReport } from "../services/api";
import "../styles/manager-reports.css";

function ManagerReports() {
  const navigate = useNavigate();

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadReport = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getManagerReport();

        setReport(data.report);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadReport();
  }, []);

  return (
    <div className="manager-reports-page">

      <header className="manager-reports-header">

        <div>
          <h1>Team Reports</h1>

          <p>
            Overview of your team and task performance.
          </p>
        </div>

        <button
          className="back-button"
          onClick={() => navigate("/manager")}
        >
          Back to Dashboard
        </button>

      </header>


      <main className="manager-reports-content">

        {loading && (
          <div className="users-message">
            Loading reports...
          </div>
        )}


        {error && (
          <div className="users-error">
            {error}
          </div>
        )}


        {!loading && !error && report && (
          <div className="reports-grid">

            {/* Team Members */}

            <div className="report-card">
              <h3>Team Members</h3>

              <strong>
                {report.totalEmployees}
              </strong>

              <p>
                Employees assigned to you
              </p>
            </div>


            {/* Total Tasks */}

            <div className="report-card">
              <h3>Total Tasks</h3>

              <strong>
                {report.totalTasks}
              </strong>

              <p>
                Tasks created by you
              </p>
            </div>


            {/* Pending */}

            <div className="report-card">
              <h3>Pending Tasks</h3>

              <strong>
                {report.pendingTasks}
              </strong>

              <p>
                Tasks waiting to start
              </p>
            </div>


            {/* In Progress */}

            <div className="report-card">
              <h3>In Progress</h3>

              <strong>
                {report.inProgressTasks}
              </strong>

              <p>
                Tasks currently active
              </p>
            </div>


            {/* Completed */}

            <div className="report-card">
              <h3>Completed Tasks</h3>

              <strong>
                {report.completedTasks}
              </strong>

              <p>
                Successfully completed
              </p>
            </div>


            {/* High Priority */}

            <div className="report-card">
              <h3>High Priority</h3>

              <strong>
                {report.highPriorityTasks}
              </strong>

              <p>
                High priority tasks
              </p>
            </div>

          </div>
        )}

      </main>

    </div>
  );
}

export default ManagerReports;