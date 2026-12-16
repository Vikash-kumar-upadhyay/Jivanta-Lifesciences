// const API_URL = "http://localhost:5000/api";
const API_URL = `${import.meta.env.VITE_API_URL}/api`;
export const loginUser = async (email, password) => {
  const response = await fetch(`${API_URL}/users/login`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      email,
      password,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
};

export const getAllUsers = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/admin/users`, {
    method: "GET",

    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch users");
  }

  return data;
};

// ==========================================
// GET ALL MANAGERS - ADMIN ONLY
// ==========================================

export const getAllManagers = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${API_URL}/admin/users/managers`,
    {
      method: "GET",

      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to fetch managers"
    );
  }

  return data;
};

export const createUserByAdmin = async (userData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/admin/users`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create user");
  }

  return data;
};

// ==========================================
// UPDATE USER - ADMIN ONLY
// ==========================================

export const updateUser = async (id, userData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/admin/users/${id}`, {
    method: "PUT",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update user");
  }

  return data;
};

// ==========================================
// DELETE USER BY ADMIN
// ==========================================

export const deleteUser = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${API_URL}/admin/users/${id}`,
    {
      method: "DELETE",

      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to delete user"
    );
  }

  return data;
};

// ==========================================
// GET MY TEAM - MANAGER ONLY
// ==========================================

export const getMyTeam = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/manager/team`, {
    method: "GET",

    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch team");
  }

  return data;
};

// ==========================================
// CREATE TASK - MANAGER ONLY
// ==========================================

export const createTask = async (taskData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/manager/tasks`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify(taskData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to create task"
    );
  }

  return data;
};


// ==========================================
// GET MANAGER TASKS
// ==========================================

export const getManagerTasks = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/manager/tasks`, {
    method: "GET",

    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to fetch tasks"
    );
  }

  return data;
};


// ==========================================
// UPDATE TASK - MANAGER ONLY
// ==========================================

export const updateTask = async (id, taskData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${API_URL}/manager/tasks/${id}`,
    {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify(taskData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to update task"
    );
  }

  return data;
};


// ==========================================
// DELETE TASK - MANAGER ONLY
// ==========================================

export const deleteTask = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${API_URL}/manager/tasks/${id}`,
    {
      method: "DELETE",

      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to delete task"
    );
  }

  return data;
};

// ==========================================
// GET MANAGER REPORT
// MANAGER ONLY
// ==========================================

export const getManagerReport = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${API_URL}/manager/reports`,
    {
      method: "GET",

      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to fetch manager report"
    );
  }

  return data;
};

// ==========================================
// EMPLOYEE TASKS
// ==========================================

// Get my assigned tasks
export const getMyTasks = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${API_URL}/employee/tasks`,
    {
      method: "GET",

      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to fetch tasks"
    );
  }

  return data;
};


// Update my task status
export const updateMyTaskStatus = async (
  id,
  status
) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${API_URL}/employee/tasks/${id}/status`,
    {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify({
        status,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to update task status"
    );
  }

  return data;
};

// ==========================================
// GET MY PROFILE
// EMPLOYEE ONLY
// ==========================================

export const getMyProfile = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${API_URL}/employee/profile`,
    {
      method: "GET",

      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to fetch profile"
    );
  }

  return data;
};

// ==========================================
// PRODUCTS
// ==========================================

// Get all active products - PUBLIC
export const getProducts = async () => {
  const response = await fetch(
    `${API_URL}/products`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to fetch products"
    );
  }

  return data;
};


// Get single product - PUBLIC
export const getProductById = async (id) => {
  const response = await fetch(
    `${API_URL}/products/${id}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to fetch product"
    );
  }

  return data;
};


// ==========================================
// CREATE PRODUCT - ADMIN ONLY
// ==========================================

export const createProduct = async (productData) => {
  const token = localStorage.getItem("token");

  const formData = new FormData();

  formData.append("name", productData.name);
  formData.append("category", productData.category);
  formData.append("description", productData.description);

  if (productData.composition) {
    formData.append("composition", productData.composition);
  }

  if (productData.dosageForm) {
    formData.append("dosageForm", productData.dosageForm);
  }

  if (productData.packaging) {
    formData.append("packaging", productData.packaging);
  }

  // Product image
  if (productData.image) {
    formData.append("image", productData.image);
  }

  const response = await fetch(
    `${API_URL}/products`,
    {
      method: "POST",

      headers: {
        Authorization: `Bearer ${token}`,
      },

      body: formData,
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to create product"
    );
  }

  return data;
};


// ==========================================
// UPDATE PRODUCT - ADMIN ONLY
// ==========================================

export const updateProduct = async (
  id,
  productData
) => {
  const token = localStorage.getItem("token");

  const formData = new FormData();

  if (productData.name !== undefined) {
    formData.append("name", productData.name);
  }

  if (productData.category !== undefined) {
    formData.append("category", productData.category);
  }

  if (productData.description !== undefined) {
    formData.append(
      "description",
      productData.description
    );
  }

  if (productData.composition !== undefined) {
    formData.append(
      "composition",
      productData.composition
    );
  }

  if (productData.dosageForm !== undefined) {
    formData.append(
      "dosageForm",
      productData.dosageForm
    );
  }

  if (productData.packaging !== undefined) {
    formData.append(
      "packaging",
      productData.packaging
    );
  }

  if (productData.image) {
    formData.append("image", productData.image);
  }

  if (productData.isActive !== undefined) {
    formData.append(
      "isActive",
      productData.isActive
    );
  }

  const response = await fetch(
    `${API_URL}/products/${id}`,
    {
      method: "PUT",

      headers: {
        Authorization: `Bearer ${token}`,
      },

      body: formData,
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to update product"
    );
  }

  return data;
};


// Delete product - ADMIN ONLY
export const deleteProduct = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${API_URL}/products/${id}`,
    {
      method: "DELETE",

      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to delete product"
    );
  }

  return data;
};


// ==========================================
// ADMIN PRODUCTS
// ==========================================

export const getAdminProducts = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${API_URL}/products/admin/all`,
    {
      method: "GET",

      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message ||
      "Failed to fetch admin products"
    );
  }

  return data;
};

// ==========================================
// GET ADMIN REPORT
// ADMIN ONLY
// ==========================================

export const getAdminReport = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${API_URL}/admin/reports`,
    {
      method: "GET",

      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to fetch admin report"
    );
  }

  return data;
};

// ==========================================
// PUBLIC INQUIRY / RFQ
// ==========================================

export const createInquiry = async (inquiryData) => {
  const response = await fetch(`${API_URL}/inquiries`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(inquiryData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to submit inquiry"
    );
  }

  return data;
};

// =====================================================
// AUTH HEADERS
// =====================================================

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

// =====================================================
// CUSTOMERS
// =====================================================

export const getCustomers = async (params = {}) => {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      query.append(key, value);
    }
  });

  const response = await fetch(
    `${API_URL}/admin/customers?${query.toString()}`,
    {
      method: "GET",
      headers: getAuthHeaders(),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch customers");
  }

  return data;
};

export const getCustomerById = async (id) => {
  const response = await fetch(
    `${API_URL}/admin/customers/${id}`,
    {
      method: "GET",
      headers: getAuthHeaders(),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch customer");
  }

  return data;
};

export const createCustomer = async (customerData) => {
  const response = await fetch(
    `${API_URL}/admin/customers`,
    {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(customerData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create customer");
  }

  return data;
};

export const updateCustomer = async (id, customerData) => {
  const response = await fetch(
    `${API_URL}/admin/customers/${id}`,
    {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(customerData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update customer");
  }

  return data;
};

export const deleteCustomer = async (id) => {
  const response = await fetch(
    `${API_URL}/admin/customers/${id}`,
    {
      method: "DELETE",
      headers: getAuthHeaders(),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete customer");
  }

  return data;
};

export const getCustomerStats = async () => {
  const response = await fetch(
    `${API_URL}/admin/customers/stats`,
    {
      method: "GET",
      headers: getAuthHeaders(),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch customer statistics");
  }

  return data;
};
