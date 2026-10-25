import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/manager-tasks.css";

import {
  getMyTeam,
  getManagerTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/api";

function ManagerTasks() {
  const navigate = useNavigate();

  const [team, setTeam] = useState([]);
  const [tasks, setTasks] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showCreateTask, setShowCreateTask] = useState(false);

  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState("");

  const [showEditTask, setShowEditTask] = useState(false);
const [editingTask, setEditingTask] = useState(null);

const [updating, setUpdating] = useState(false);
const [editError, setEditError] = useState("");

const [editFormData, setEditFormData] = useState({
  title: "",
  description: "",
  assignedTo: "",
  priority: "medium",
  dueDate: "",
  status: "pending",
});

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    assignedTo: "",
    priority: "medium",
    dueDate: "",
  });


  // ==========================================
  // LOAD TEAM + TASKS
  // ==========================================

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError("");

        const [teamData, taskData] =
          await Promise.all([
            getMyTeam(),
            getManagerTasks(),
          ]);

        setTeam(teamData.employees || []);
        setTasks(taskData.tasks || []);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);


  // ==========================================
  // INPUT CHANGE
  // ==========================================

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEditInputChange = (e) => {
  const { name, value } = e.target;

  setEditFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};


  // ==========================================
  // CREATE TASK
  // ==========================================

  const handleCreateTask = async (e) => {
    e.preventDefault();

    setFormError("");

    if (
      !formData.title ||
      !formData.description ||
      !formData.assignedTo
    ) {
      setFormError(
        "Title, description and employee are required"
      );

      return;
    }

    try {
      setCreating(true);

      const data = await createTask(formData);

      setTasks((prev) => [
        data.task,
        ...prev,
      ]);

      setFormData({
        title: "",
        description: "",
        assignedTo: "",
        priority: "medium",
        dueDate: "",
      });

      setShowCreateTask(false);

    } catch (error) {
      setFormError(error.message);

    } finally {
      setCreating(false);
    }
  };

  const handleEditTask = (task) => {
  setEditingTask(task);

  setEditFormData({
    title: task.title || "",
    description: task.description || "",
    assignedTo: task.assignedTo?._id || "",
    priority: task.priority || "medium",
    dueDate: task.dueDate
      ? new Date(task.dueDate)
          .toISOString()
          .split("T")[0]
      : "",
    status: task.status || "pending",
  });

  setEditError("");
  setShowEditTask(true);
};

const handleUpdateTask = async (e) => {
  e.preventDefault();

  setEditError("");

  if (
    !editFormData.title ||
    !editFormData.description ||
    !editFormData.assignedTo
  ) {
    setEditError(
      "Title, description and employee are required"
    );
    return;
  }

  try {
    setUpdating(true);

    const data = await updateTask(
      editingTask._id,
      editFormData
    );

    setTasks((prev) =>
      prev.map((task) =>
        task._id === editingTask._id
          ? data.task
          : task
      )
    );

    setShowEditTask(false);
    setEditingTask(null);

    setEditFormData({
      title: "",
      description: "",
      assignedTo: "",
      priority: "medium",
      dueDate: "",
      status: "pending",
    });

  } catch (error) {
    setEditError(error.message);
  } finally {
    setUpdating(false);
  }
};

  // ==========================================
  // DELETE TASK
  // ==========================================

  const handleDeleteTask = async (task) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${task.title}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteTask(task._id);

      setTasks((prev) =>
        prev.filter(
          (item) => item._id !== task._id
        )
      );

    } catch (error) {
      alert(error.message);
    }
  };


  return (
    <div className="manager-tasks-page">

      {/* =====================================
          HEADER
      ====================================== */}

      <header className="manager-tasks-header">

        <div>
          <h1>Task Management</h1>

          <p>
            Create and manage tasks for your team.
          </p>
        </div>


        <button
          className="back-button"
          onClick={() =>
            navigate("/manager")
          }
        >
          Back to Dashboard
        </button>

      </header>


      <main className="manager-tasks-content">

        {/* =====================================
            TOP BAR
        ====================================== */}

        <div className="tasks-topbar">

          <div>
            <h2>My Tasks</h2>

            <p>
              Total Tasks:{" "}
              <strong>{tasks.length}</strong>
            </p>
          </div>


          <button
            className="add-task-button"
            onClick={() => {
              setShowCreateTask(true);
              setFormError("");
            }}
          >
            + Create Task
          </button>

        </div>


        {/* =====================================
            CREATE TASK MODAL
        ====================================== */}

        {showCreateTask && (
          <div className="task-modal-overlay">

            <div className="task-modal">

              <div className="task-modal-header">

                <div>
                  <h2>Create New Task</h2>

                  <p>
                    Assign a task to your team member.
                  </p>
                </div>


                <button
                  className="close-task-modal"
                  onClick={() =>
                    setShowCreateTask(false)
                  }
                >
                  ×
                </button>

              </div>


              <form
                onSubmit={handleCreateTask}
              >

                {/* Title */}

                <div className="form-group">

                  <label>Task Title</label>

                  <input
                    type="text"
                    name="title"
                    placeholder="Enter task title"
                    value={formData.title}
                    onChange={
                      handleInputChange
                    }
                  />

                </div>


                {/* Description */}

                <div className="form-group">

                  <label>Description</label>

                  <textarea
                    name="description"
                    placeholder="Enter task description"
                    rows="4"
                    value={
                      formData.description
                    }
                    onChange={
                      handleInputChange
                    }
                  />

                </div>


                {/* Employee */}

                <div className="form-group">

                  <label>Assign To</label>

                  <select
                    name="assignedTo"
                    value={
                      formData.assignedTo
                    }
                    onChange={
                      handleInputChange
                    }
                  >

                    <option value="">
                      Select Employee
                    </option>

                    {team.map((employee) => (
                      <option
                        key={employee._id}
                        value={employee._id}
                      >
                        {employee.name}
                      </option>
                    ))}

                  </select>

                </div>


                {/* Priority */}

                <div className="form-group">

                  <label>Priority</label>

                  <select
                    name="priority"
                    value={
                      formData.priority
                    }
                    onChange={
                      handleInputChange
                    }
                  >

                    <option value="low">
                      Low
                    </option>

                    <option value="medium">
                      Medium
                    </option>

                    <option value="high">
                      High
                    </option>

                  </select>

                </div>


                {/* Due Date */}

                <div className="form-group">

                  <label>Due Date</label>

                  <input
                    type="date"
                    name="dueDate"
                    value={
                      formData.dueDate
                    }
                    onChange={
                      handleInputChange
                    }
                  />

                </div>


                {formError && (
                  <div className="form-error">
                    {formError}
                  </div>
                )}


                <div className="modal-actions">

                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() =>
                      setShowCreateTask(false)
                    }
                  >
                    Cancel
                  </button>


                  <button
                    type="submit"
                    className="create-button"
                    disabled={creating}
                  >
                    {creating
                      ? "Creating..."
                      : "Create Task"}
                  </button>

                </div>

              </form>

            </div>

          </div>
        )}

        {showEditTask && (
  <div className="task-modal-overlay">

    <div className="task-modal">

      <div className="task-modal-header">

        <div>
          <h2>Edit Task</h2>

          <p>
            Update task information.
          </p>
        </div>

        <button
          className="close-task-modal"
          onClick={() => {
            setShowEditTask(false);
            setEditingTask(null);
            setEditError("");
          }}
        >
          ×
        </button>

      </div>


      <form onSubmit={handleUpdateTask}>

        {/* Title */}

        <div className="form-group">

          <label>Task Title</label>

          <input
            type="text"
            name="title"
            placeholder="Enter task title"
            value={editFormData.title}
            onChange={handleEditInputChange}
          />

        </div>


        {/* Description */}

        <div className="form-group">

          <label>Description</label>

          <textarea
            name="description"
            placeholder="Enter task description"
            rows="4"
            value={editFormData.description}
            onChange={handleEditInputChange}
          />

        </div>


        {/* Employee */}

        <div className="form-group">

          <label>Assign To</label>

          <select
            name="assignedTo"
            value={editFormData.assignedTo}
            onChange={handleEditInputChange}
          >

            <option value="">
              Select Employee
            </option>

            {team.map((employee) => (
              <option
                key={employee._id}
                value={employee._id}
              >
                {employee.name}
              </option>
            ))}

          </select>

        </div>


        {/* Priority */}

        <div className="form-group">

          <label>Priority</label>

          <select
            name="priority"
            value={editFormData.priority}
            onChange={handleEditInputChange}
          >

            <option value="low">
              Low
            </option>

            <option value="medium">
              Medium
            </option>

            <option value="high">
              High
            </option>

          </select>

        </div>


        {/* Status */}

        <div className="form-group">

          <label>Status</label>

          <select
            name="status"
            value={editFormData.status}
            onChange={handleEditInputChange}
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


        {/* Due Date */}

        <div className="form-group">

          <label>Due Date</label>

          <input
            type="date"
            name="dueDate"
            value={editFormData.dueDate}
            onChange={handleEditInputChange}
          />

        </div>


        {editError && (
          <div className="form-error">
            {editError}
          </div>
        )}


        <div className="modal-actions">

          <button
            type="button"
            className="cancel-button"
            onClick={() => {
              setShowEditTask(false);
              setEditingTask(null);
              setEditError("");
            }}
          >
            Cancel
          </button>


          <button
            type="submit"
            className="create-button"
            disabled={updating}
          >
            {updating
              ? "Updating..."
              : "Update Task"}
          </button>

        </div>

      </form>

    </div>

  </div>
)}


        {/* =====================================
            LOADING
        ====================================== */}

        {loading && (
          <div className="users-message">
            Loading tasks...
          </div>
        )}


        {/* =====================================
            ERROR
        ====================================== */}

        {error && (
          <div className="users-error">
            {error}
          </div>
        )}


        {/* =====================================
            TASK TABLE
        ====================================== */}

        {!loading && !error && (

          <div className="tasks-table-container">

            <table className="tasks-table">

              <thead>

                <tr>
                  <th>#</th>
                  <th>Task</th>
                  <th>Assigned To</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Due Date</th>
                  <th>Actions</th>
                </tr>

              </thead>


              <tbody>

                {tasks.length === 0 ? (

                  <tr>

                    <td
                      colSpan="7"
                      className="no-tasks"
                    >
                      No tasks created yet.
                    </td>

                  </tr>

                ) : (

                  tasks.map((task, index) => (

                    <tr key={task._id}>

                      <td>
                        {index + 1}
                      </td>

                      <td>
                        <strong>
                          {task.title}
                        </strong>

                        <div>
                          {task.description}
                        </div>
                      </td>


                      <td>
  {task.assignedTo?.name ||
    team.find(
      (employee) =>
        employee._id ===
        (task.assignedTo?._id || task.assignedTo)
    )?.name ||
    "Unknown"}
</td>


                      <td>
                        <span
                          className={`task-priority ${task.priority}`}
                        >
                          {task.priority}
                        </span>
                      </td>


                      <td>
                        <span
                          className={`task-status ${task.status}`}
                        >
                          {task.status}
                        </span>
                      </td>


                      <td>
                        {task.dueDate
                          ? new Date(
                              task.dueDate
                            ).toLocaleDateString()
                          : "No deadline"}
                      </td>


                      <td>

  <div className="task-actions">

    <button
      className="edit-button"
      onClick={() =>
        handleEditTask(task)
      }
    >
      Edit
    </button>

    <button
      className="delete-button"
      onClick={() =>
        handleDeleteTask(task)
      }
    >
      Delete
    </button>

  </div>

</td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        )}

      </main>

    </div>
  );
}

export default ManagerTasks;