import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getMyTasks,
  updateMyTaskStatus,
} from "../services/api";

import "../styles/employee-tasks.css";


function EmployeeTasks() {

  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedTask, setSelectedTask] =
    useState(null);

  const [updatingTask, setUpdatingTask] =
    useState(null);


  // ==========================================
  // LOAD TASKS
  // ==========================================

  useEffect(() => {

    const loadTasks = async () => {

      try {

        setLoading(true);
        setError("");

        const data = await getMyTasks();

        setTasks(data.tasks || []);

      } catch (error) {

        setError(error.message);

      } finally {

        setLoading(false);

      }

    };

    loadTasks();

  }, []);


  // ==========================================
  // UPDATE STATUS
  // ==========================================

  const handleStatusChange = async (
    taskId,
    status
  ) => {

    try {

      setUpdatingTask(taskId);

      const data =
        await updateMyTaskStatus(
          taskId,
          status
        );

      setTasks((prev) =>
        prev.map((task) =>
          task._id === taskId
            ? data.task
            : task
        )
      );

      // Update selected task also
      if (
        selectedTask &&
        selectedTask._id === taskId
      ) {
        setSelectedTask(data.task);
      }

    } catch (error) {

      alert(error.message);

    } finally {

      setUpdatingTask(null);

    }

  };


  // ==========================================
  // STATUS CLASS
  // ==========================================

  const getStatusClass = (status) => {

    if (status === "completed") {
      return "task-status completed";
    }

    if (status === "in-progress") {
      return "task-status in-progress";
    }

    return "task-status pending";

  };


  // ==========================================
  // PRIORITY CLASS
  // ==========================================

  const getPriorityClass = (priority) => {

    if (priority === "high") {
      return "task-priority high";
    }

    if (priority === "low") {
      return "task-priority low";
    }

    return "task-priority medium";

  };


  return (
    <div className="dashboard-page">


      {/* =====================================
          TASK DETAILS MODAL
      ====================================== */}

      {selectedTask && (

        <div className="employee-modal-overlay">

          <div className="employee-modal">

            <div className="employee-modal-header">

              <div>

                <h2>
                  Task Details
                </h2>

                <p>
                  View task information
                </p>

              </div>


              <button
                className="close-employee-modal"
                onClick={() =>
                  setSelectedTask(null)
                }
              >
                ×
              </button>

            </div>


            <div className="employee-details">

              <div className="employee-detail-item">

                <span>Title</span>

                <strong>
                  {selectedTask.title}
                </strong>

              </div>


              <div className="employee-detail-item">

                <span>Description</span>

                <strong>
                  {selectedTask.description}
                </strong>

              </div>


              <div className="employee-detail-item">

                <span>Priority</span>

                <strong>
                  {selectedTask.priority}
                </strong>

              </div>


              <div className="employee-detail-item">

                <span>Status</span>

                <strong>
                  {selectedTask.status}
                </strong>

              </div>


              {selectedTask.dueDate && (

                <div className="employee-detail-item">

                  <span>Due Date</span>

                  <strong>
                    {new Date(
                      selectedTask.dueDate
                    ).toLocaleDateString()}
                  </strong>

                </div>

              )}


              {selectedTask.assignedBy && (

                <div className="employee-detail-item">

                  <span>Assigned By</span>

                  <strong>
                    {selectedTask.assignedBy.name}
                  </strong>

                </div>

              )}

            </div>


            <div className="employee-modal-actions">

              <button
                onClick={() =>
                  setSelectedTask(null)
                }
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}


      {/* =====================================
          HEADER
      ====================================== */}

      <header className="dashboard-header">

        <div>

          <h1>
            Jivanta-Lifesciences
          </h1>

          <p>
            Employee Tasks
          </p>

        </div>


        <button
          onClick={() =>
            navigate("/employee")
          }
        >
          Back to Dashboard
        </button>

      </header>


      {/* =====================================
          CONTENT
      ====================================== */}

      <main className="dashboard-content">


        <div className="welcome-card">

          <h2>
            My Tasks
          </h2>

          <p>
            View and manage tasks assigned
            to you.
          </p>

        </div>


        {/* =================================
            LOADING
        ================================== */}

        {loading && (

          <div className="dashboard-card">

            <p>
              Loading tasks...
            </p>

          </div>

        )}


        {/* =================================
            ERROR
        ================================== */}

        {error && (

          <div className="dashboard-card">

            <p>
              {error}
            </p>

          </div>

        )}


        {/* =================================
            NO TASKS
        ================================== */}

        {!loading &&
          !error &&
          tasks.length === 0 && (

            <div className="dashboard-card">

              <h3>
                No Tasks
              </h3>

              <p>
                You currently have no tasks
                assigned to you.
              </p>

            </div>

          )}


        {/* =================================
            TASK LIST
        ================================== */}

        {!loading &&
          !error &&
          tasks.length > 0 && (

            <div className="dashboard-card">

              <div className="tasks-header">

                <div>

                  <h3>
                    Assigned Tasks
                  </h3>

                  <p>
                    Total Tasks:{" "}
                    <strong>
                      {tasks.length}
                    </strong>
                  </p>

                </div>

              </div>


              <div className="employee-task-list">

                {tasks.map((task) => (

                  <div
                    className="employee-task-item"
                    key={task._id}
                  >

                    <div className="employee-task-info">

                      <h4>
                        {task.title}
                      </h4>

                      <p>
                        {task.description}
                      </p>


                      <div className="employee-task-meta">

                        <span
                          className={getPriorityClass(
                            task.priority
                          )}
                        >
                          {task.priority}
                        </span>


                        <span
                          className={getStatusClass(
                            task.status
                          )}
                        >
                          {task.status}
                        </span>


                        {task.dueDate && (

                          <span>
                            Due:{" "}
                            {new Date(
                              task.dueDate
                            ).toLocaleDateString()}
                          </span>

                        )}

                      </div>

                    </div>


                    <div className="employee-task-actions">

                      <button
                        className="view-team-member"
                        onClick={() =>
                          setSelectedTask(task)
                        }
                      >
                        View
                      </button>


                      <select
                        value={task.status}
                        disabled={
                          updatingTask === task._id
                        }
                        onChange={(e) =>
                          handleStatusChange(
                            task._id,
                            e.target.value
                          )
                        }
                      >

                        <option value="pending">
                          Pending
                        </option>

                        <option value="in-progress">
                          In Progress
                        </option>

                        <option value="completed">
                          Completed
                        </option>

                      </select>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          )}

      </main>

    </div>
  );
}

export default EmployeeTasks;