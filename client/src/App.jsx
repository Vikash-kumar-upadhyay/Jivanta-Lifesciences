import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import EmployeeTasks from "./pages/EmployeeTasks";
import EmployeeProfile from "./pages/EmployeeProfile";
import ManagerTasks from "./pages/ManagerTasks";
import ManagerReports from "./pages/managerReports";

import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Quote from "./pages/Quote";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import AdminProducts from "./pages/AdminProducts";
import AdminInquiries from "./pages/AdminInquiries";
import "./App.css";

import Users from "./pages/Users";

import Quality from "./pages/Quality";
import Certifications from "./pages/Certifications";
import ExportMarkets from "./pages/ExportMarkets";
import Contact from "./pages/Contact";
import AdminCustomers from "./pages/AdminCustomers";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* =========================
    PUBLIC WEBSITE
========================= */}

<Route
  path="/"
  element={
    <>
      <Navbar />
      <Home />
    </>
  }
/>

<Route
  path="/about"
  element={
    <>
      <Navbar />
      <About />
    </>
  }
/>

<Route
  path="/products"
  element={
    <>
      <Navbar />
      <Products />
    </>
  }
/>

<Route
  path="/products/:id"
  element={
    <>
      <Navbar />
      <ProductDetails />
    </>
  }
/>

<Route
  path="/quote"
  element={
    <>
      <Navbar />
      <Quote />
    </>
  }
/>

<Route
  path="/quality"
  element={
    <>
      <Navbar />
      <Quality />
    </>
  }
/>

<Route
  path="/certifications"
  element={
    <>
      <Navbar />
      <Certifications />
    </>
  }
/>

<Route
  path="/export-markets"
  element={
    <>
      <Navbar />
      <ExportMarkets />
    </>
  }
/>

<Route
  path="/contact"
  element={
    <>
      <Navbar />
      <Contact />
    </>
  }
/>

<Route
  path="/admin/customers"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminCustomers />
    </ProtectedRoute>
  }
/>

        {/* =========================
            LOGIN
        ========================= */}

        <Route
          path="/login"
          element={<Login />}
        />


        {/* =========================
            ADMIN
            Only Admin
        ========================= */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />


        {/* =========================
            ADMIN USER MANAGEMENT
            Only Admin
        ========================= */}

        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Users />
            </ProtectedRoute>
          }
        />

        <Route
  path="/admin/products"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminProducts />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/inquiries"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminInquiries />
    </ProtectedRoute>
  }
/>


        {/* =========================
            MANAGER DASHBOARD
            Admin + Manager
        ========================= */}

        <Route
          path="/manager"
          element={
            <ProtectedRoute
              allowedRoles={["admin", "manager"]}
            >
              <ManagerDashboard />
            </ProtectedRoute>
          }
        />


        {/* =========================
            MANAGER TASKS
            Admin + Manager
        ========================= */}

        <Route
          path="/manager/tasks"
          element={
            <ProtectedRoute
              allowedRoles={["admin", "manager"]}
            >
              <ManagerTasks />
            </ProtectedRoute>
          }
        />


        {/* =========================
            MANAGER REPORTS
            Admin + Manager
        ========================= */}

        <Route
          path="/manager/reports"
          element={
            <ProtectedRoute
              allowedRoles={["admin", "manager"]}
            >
              <ManagerReports />
            </ProtectedRoute>
          }
        />


        {/* =========================
            EMPLOYEE
            Admin + Manager + Employee
        ========================= */}

        <Route
          path="/employee"
          element={
            <ProtectedRoute
              allowedRoles={[
                "admin",
                "manager",
                "employee",
              ]}
            >
              <EmployeeDashboard />
            </ProtectedRoute>
          }
        />

        <Route
  path="/employee/tasks"
  element={
    <ProtectedRoute
      allowedRoles={["employee"]}
    >
      <EmployeeTasks />
    </ProtectedRoute>
  }
/>

<Route
  path="/employee/profile"
  element={
    <ProtectedRoute
      allowedRoles={["employee"]}
    >
      <EmployeeProfile />
    </ProtectedRoute>
  }
/>


        {/* =========================
            DEFAULT
        ========================= */}

        <Route
          path="*"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;