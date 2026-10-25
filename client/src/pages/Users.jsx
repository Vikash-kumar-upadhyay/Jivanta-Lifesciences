import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/users.css";
import {
  getAllUsers,
  getAllManagers,
  createUserByAdmin,
  updateUser,
  deleteUser,
} from "../services/api";

function Users() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [managers, setManagers] = useState([]);

  const [showAddUser, setShowAddUser] = useState(false);

  const [showEditUser, setShowEditUser] = useState(false);
const [editingUser, setEditingUser] = useState(null);

const [updating, setUpdating] = useState(false);
const [editError, setEditError] = useState("");

const [formData, setFormData] = useState({
  name: "",
  email: "",
  password: "",
  role: "employee",
  manager: "",
});

const [editFormData, setEditFormData] = useState({
  name: "",
  email: "",
  password: "",
  role: "employee",
  manager: "",
});

const [creating, setCreating] = useState(false);
const [formError, setFormError] = useState("");

const handleInputChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => {
    if (name === "role") {
      return {
        ...prev,
        role: value,
        manager: value === "employee" ? prev.manager : "",
      };
    }

    return {
      ...prev,
      [name]: value,
    };
  });
};

const handleEditInputChange = (e) => {
  const { name, value } = e.target;

  setEditFormData((prev) => {
    if (name === "role") {
      return {
        ...prev,
        role: value,
        manager:
          value === "employee"
            ? prev.manager
            : "",
      };
    }

    return {
      ...prev,
      [name]: value,
    };
  });
};


const handleCreateUser = async (e) => {
  e.preventDefault();

  setFormError("");

 if (
  !formData.name ||
  !formData.email ||
  !formData.password
) {
  setFormError(
    "Name, email and password are required"
  );
  return;
}

if (
  formData.role === "employee" &&
  !formData.manager
) {
  setFormError(
    "Please select a manager for the employee"
  );
  return;
}

  try {
    setCreating(true);

    const data = await createUserByAdmin(formData);

    setUsers((prev) => [
      data.user,
      ...prev,
    ]);

    setFormData({
  name: "",
  email: "",
  password: "",
  role: "employee",
  manager: "",
});

    setShowAddUser(false);

  } catch (error) {
    setFormError(error.message);
  } finally {
    setCreating(false);
  }
};

const handleEditUser = (user) => {
  setEditingUser(user);

  setEditFormData({
  name: user.name || "",
  email: user.email || "",
  password: "",
  role: user.role || "employee",
  manager: user.manager?._id || user.manager || "",
});

  setEditError("");
  setShowEditUser(true);
};

const handleUpdateUser = async (e) => {
  e.preventDefault();

  setEditError("");

  if (!editFormData.name || !editFormData.email) {
    setEditError("Name and email are required");
    return;
  }

  if (
  editFormData.role === "employee" &&
  !editFormData.manager
) {
  setEditError(
    "Please select a manager for the employee"
  );
  return;
}

  try {
    setUpdating(true);

    const updateData = {
  name: editFormData.name,
  email: editFormData.email,
  role: editFormData.role,
  manager:
    editFormData.role === "employee"
      ? editFormData.manager || null
      : null,
};

    // Password sirf tab bhejna hai jab user ne enter kiya ho
    if (editFormData.password) {
      updateData.password = editFormData.password;
    }

    const data = await updateUser(
      editingUser._id,
      updateData
    );

    setUsers((prev) =>
      prev.map((user) =>
        user._id === editingUser._id
          ? {
              ...user,
              ...data.user,
            }
          : user
      )
    );

    setShowEditUser(false);
    setEditingUser(null);

    setEditFormData({
  name: "",
  email: "",
  password: "",
  role: "employee",
  manager: "",
});

  } catch (error) {
    setEditError(error.message);
  } finally {
    setUpdating(false);
  }
};

const handleDeleteUser = async (user) => {
  const confirmed = window.confirm(
    `Are you sure you want to delete ${user.name}?`
  );

  if (!confirmed) {
    return;
  }

  try {
    await deleteUser(user._id);

    setUsers((prev) =>
      prev.filter(
        (item) => item._id !== user._id
      )
    );

  } catch (error) {
    alert(error.message);
  }
};

  useEffect(() => {
  const loadUsers = async () => {
    try {
      setLoading(true);

      const [usersData, managersData] =
        await Promise.all([
          getAllUsers(),
          getAllManagers(),
        ]);

      setUsers(usersData.users || []);
      setManagers(managersData.managers || []);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  loadUsers();
}, []);



  return (
    <div className="users-page">

      <header className="users-header">

        <div>
          <h1>User Management</h1>
          <p>Manage system users and their roles.</p>
        </div>

        <button
          className="back-button"
          onClick={() => navigate("/admin")}
        >
          Back to Dashboard
        </button>

      </header>


      <main className="users-content">

        <div className="users-topbar">

          <div>
            <h2>All Users</h2>
            <p>
              Total Users: <strong>{users.length}</strong>
            </p>
          </div>

          <button
  className="add-user-button"
  onClick={() => {
    setShowAddUser(true);
    setFormError("");
  }}
>
  + Add User
</button>

        </div>

        {showAddUser && (
  <div className="add-user-overlay">

    <div className="add-user-modal">

      <div className="modal-header">

        <div>
          <h2>Add New User</h2>
          <p>Create a new system user.</p>
        </div>

        <button
          className="close-modal"
          onClick={() => setShowAddUser(false)}
        >
          ×
        </button>

      </div>


      <form onSubmit={handleCreateUser}>

        <div className="form-group">

          <label>Name</label>

          <input
            type="text"
            name="name"
            placeholder="Enter full name"
            value={formData.name}
            onChange={handleInputChange}
          />

        </div>


        <div className="form-group">

          <label>Email</label>

          <input
            type="email"
            name="email"
            placeholder="Enter email address"
            value={formData.email}
            onChange={handleInputChange}
          />

        </div>


        <div className="form-group">

          <label>Password</label>

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleInputChange}
          />

        </div>


        <div className="form-group">

          <label>Role</label>

          <select
            name="role"
            value={formData.role}
            onChange={handleInputChange}
          >
            <option value="employee">
              Employee
            </option>

            <option value="manager">
              Manager
            </option>

            <option value="admin">
              Admin
            </option>

          </select>

        </div>

        {formData.role === "employee" && (
  <div className="form-group">

    <label>Manager</label>

    <select
      name="manager"
      value={formData.manager}
      onChange={handleInputChange}
    >

      <option value="">
        Select Manager
      </option>

      {managers.map((manager) => (
        <option
          key={manager._id}
          value={manager._id}
        >
          {manager.name}
        </option>
      ))}

    </select>

  </div>
)}


        {formError && (
          <div className="form-error">
            {formError}
          </div>
        )}


        <div className="modal-actions">

          <button
            type="button"
            className="cancel-button"
            onClick={() => setShowAddUser(false)}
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
              : "Create User"}
          </button>

        </div>

      </form>

    </div>

  </div>
)}

{showEditUser && (
  <div className="add-user-overlay">

    <div className="add-user-modal">

      <div className="modal-header">

        <div>
          <h2>Edit User</h2>
          <p>Update user information.</p>
        </div>

        <button
          className="close-modal"
          onClick={() => {
            setShowEditUser(false);
            setEditingUser(null);
            setEditError("");
          }}
        >
          ×
        </button>

      </div>

      <form onSubmit={handleUpdateUser}>

        {/* Name */}

        <div className="form-group">

          <label>Name</label>

          <input
            type="text"
            name="name"
            placeholder="Enter full name"
            value={editFormData.name}
            onChange={handleEditInputChange}
          />

        </div>


        {/* Email */}

        <div className="form-group">

          <label>Email</label>

          <input
            type="email"
            name="email"
            placeholder="Enter email address"
            value={editFormData.email}
            onChange={handleEditInputChange}
          />

        </div>


        {/* Password */}

        <div className="form-group">

          <label>
            Password
            <span
              style={{
                fontWeight: "normal",
                fontSize: "13px",
                marginLeft: "8px",
                color: "#777",
              }}
            >
              (Leave blank to keep current password)
            </span>
          </label>

          <input
            type="password"
            name="password"
            placeholder="Enter new password"
            value={editFormData.password}
            onChange={handleEditInputChange}
          />

        </div>


        {/* Role */}

        <div className="form-group">

          <label>Role</label>

          <select
            name="role"
            value={editFormData.role}
            onChange={handleEditInputChange}
          >

            <option value="employee">
              Employee
            </option>

            <option value="manager">
              Manager
            </option>

            <option value="admin">
              Admin
            </option>

          </select>

        </div>

        {/* Manager */}

{editFormData.role === "employee" && (
  <div className="form-group">

    <label>Manager</label>

    <select
      name="manager"
      value={editFormData.manager}
      onChange={handleEditInputChange}
    >

      <option value="">
        Select Manager
      </option>

      {managers.map((manager) => (
        <option
          key={manager._id}
          value={manager._id}
        >
          {manager.name}
        </option>
      ))}

    </select>

  </div>
)}

        {/* Error */}

        {editError && (
          <div className="form-error">
            {editError}
          </div>
        )}


        {/* Buttons */}

        <div className="modal-actions">

          <button
            type="button"
            className="cancel-button"
            onClick={() => {
              setShowEditUser(false);
              setEditingUser(null);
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
              : "Update User"}
          </button>

        </div>

      </form>

    </div>

  </div>
)}


        {loading && (
          <div className="users-message">
            Loading users...
          </div>
        )}


        {error && (
          <div className="users-error">
            {error}
          </div>
        )}


        {!loading && !error && (

          <div className="users-table-container">

            <table className="users-table">

              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>


              <tbody>

                {users.length === 0 ? (

                  <tr>
                    <td colSpan="6" className="no-users">
                      No users found.
                    </td>
                  </tr>

                ) : (

                  users.map((user, index) => (

                    <tr key={user._id}>

                      <td>{index + 1}</td>

                      <td className="user-name">
                        {user.name}
                      </td>

                      <td>
                        {user.email}
                      </td>

                      <td>
                        <span
                          className={`role-badge ${user.role}`}
                        >
                          {user.role}
                        </span>
                      </td>

                      <td>
                        {new Date(
                          user.createdAt
                        ).toLocaleDateString()}
                      </td>

                      <td>

                        <div className="user-actions">

                          <button
  className="edit-button"
  onClick={() => handleEditUser(user)}
>
  Edit
</button>

                          <button
  className="delete-button"
  onClick={() => handleDeleteUser(user)}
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

export default Users;