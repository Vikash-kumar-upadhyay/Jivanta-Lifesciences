import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyProfile } from "../services/api";
import "../styles/employee-profile.css";

function EmployeeProfile() {
  const navigate = useNavigate();

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getMyProfile();

        setEmployee(data.employee);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  return (
    <div className="dashboard-page">

      {/* ================================
          HEADER
      ================================= */}

      <header className="dashboard-header">

        <div>
          <h1>Jivanta-Lifesciences</h1>
          <p>My Profile</p>
        </div>

        <button
          onClick={() => navigate("/employee")}
        >
          Back to Dashboard
        </button>

      </header>


      {/* ================================
          CONTENT
      ================================= */}

      <main className="dashboard-content">

        {loading && (
          <div className="dashboard-card">
            <p>Loading profile...</p>
          </div>
        )}


        {error && (
          <div className="dashboard-card">
            <p>{error}</p>
          </div>
        )}


        {!loading && !error && employee && (

          <div className="dashboard-card">

            <h2>Profile Information</h2>

            <div className="employee-details">

              {/* Name */}

              <div className="employee-detail-item">

                <span>Name</span>

                <strong>
                  {employee.name}
                </strong>

              </div>


              {/* Email */}

              <div className="employee-detail-item">

                <span>Email</span>

                <strong>
                  {employee.email}
                </strong>

              </div>


              {/* Role */}

              <div className="employee-detail-item">

                <span>Role</span>

                <strong>
                  {employee.role?.charAt(0).toUpperCase() +
  employee.role?.slice(1)}
                </strong>

              </div>


              {/* Manager */}

              <div className="employee-detail-item">

                <span>Manager</span>

                <strong>
                  {employee.manager
                    ? employee.manager.name
                    : "Not Assigned"}
                </strong>

              </div>


              {/* Manager Email */}

              {employee.manager && (

                <div className="employee-detail-item">

                  <span>Manager Email</span>

                  <strong>
                    {employee.manager.email}
                  </strong>

                </div>

              )}


              {/* Joined */}

              <div className="employee-detail-item">

                <span>Joined</span>

                <strong>
                  {new Date(
                    employee.createdAt
                  ).toLocaleDateString()}
                </strong>

              </div>

            </div>

          </div>

        )}

      </main>

    </div>
  );
}

export default EmployeeProfile;