import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAdminReport } from "../services/api";
import "../styles/admin-dashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  

const [report, setReport] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

  // ==========================================
  // LOAD ADMIN DASHBOARD DATA
  // ==========================================

  useEffect(() => {
  const loadAdminReport = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAdminReport();

      setReport(data.report);
    } catch (error) {
      console.error(
        "Failed to load admin report:",
        error
      );

      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  loadAdminReport();
}, []);


  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  // ==========================================
  // FORMAT VALUE
  // ==========================================

  const displayValue = (value) => {
    return loading ? "..." : value;
  };

  return (
    <div className="admin-dashboard-page">

      {/* ======================================
          HEADER
      ======================================= */}

      <header className="admin-dashboard-header">

        <div>
          <h1>Jivanta-Lifesciences</h1>

          <p>
            Admin Dashboard · Export Business Management
          </p>
        </div>

        <div className="admin-header-right">

          <div className="admin-user-info">
            <strong>{user?.name}</strong>
            <span>{user?.role}</span>
          </div>

          <button
            className="admin-logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </header>


      <main className="admin-dashboard-content">

        {/* ======================================
            WELCOME
        ======================================= */}

        <section className="admin-welcome-card">

          <div>
            <span className="dashboard-label">
              BUSINESS CONTROL CENTER
            </span>

            <h2>
              Welcome, {user?.name}
            </h2>

            <p>
              Manage Jivanta-Lifesciences export
              operations, products, buyers, orders
              and team performance from one place.
            </p>
          </div>

        </section>


        {/* ======================================
            BUSINESS OVERVIEW
        ======================================= */}

        <section className="dashboard-section">

          <div className="section-heading">
            <div>
              <span>BUSINESS OVERVIEW</span>
              <h2>Export Business Summary</h2>
            </div>
          </div>


          <div className="admin-stat-grid">

            {/* INQUIRIES */}

            <div
  className="admin-stat-card clickable"
  onClick={() =>
    navigate("/admin/inquiries")
  }
>
  <div className="stat-card-top">
    <span>Inquiries / RFQs</span>
    <span className="stat-icon">RFQ</span>
  </div>

  <h3>
    {displayValue(
      report?.businessOverview?.totalInquiries || 0
    )}
  </h3>

  <p>
    Total buyer inquiries received
  </p>

  <small>
    {displayValue(
      report?.businessOverview?.newInquiries || 0
    )}{" "}
    new inquiries
  </small>
</div>


            {/* CUSTOMERS */}

            <div className="admin-stat-card">

              <div className="stat-card-top">
                <span>Customers</span>
                <span className="stat-icon">CUS</span>
              </div>

             <h3>
  {displayValue(
    report?.businessOverview?.customers || 0
  )}
</h3>

              <p>
                Export buyers and customers
              </p>

              <small>
                Customer module will be connected
              </small>

            </div>


            {/* QUOTATIONS */}

            <div className="admin-stat-card">

              <div className="stat-card-top">
                <span>Quotations</span>
                <span className="stat-icon">QT</span>
              </div>

              <h3>
  {displayValue(
    report?.businessOverview?.quotations || 0
  )}
</h3>

              <p>
                Commercial quotations issued
              </p>

              <small>
                Quotation module pending
              </small>

            </div>


            {/* PROFORMA */}

            <div className="admin-stat-card">

              <div className="stat-card-top">
                <span>Proforma Invoices</span>
                <span className="stat-icon">PI</span>
              </div>

              <h3>
  {displayValue(
    report?.businessOverview?.proformaInvoices || 0
  )}
</h3>

              <p>
                Proforma invoices generated
              </p>

              <small>
                Module pending
              </small>

            </div>


            {/* INVOICES */}

            <div className="admin-stat-card">

              <div className="stat-card-top">
                <span>Invoices</span>
                <span className="stat-icon">INV</span>
              </div>

              <h3>
  {displayValue(
    report?.businessOverview?.invoices || 0
  )}
</h3>

              <p>
                Export invoices generated
              </p>

              <small>
                Module pending
              </small>

            </div>


            {/* EXPORT VALUE */}

            <div className="admin-stat-card">

              <div className="stat-card-top">
                <span>Export Value</span>
                <span className="stat-icon">₹</span>
              </div>

              <h3>
  ₹ {displayValue(
    report?.businessOverview?.exportValue || 0
  )}
</h3>

              <p>
                Total recorded export value
              </p>

              <small>
                Will update from invoices
              </small>

            </div>

          </div>

        </section>


        {/* ======================================
            EXPORT OVERVIEW
        ======================================= */}

        <section className="dashboard-section">

          <div className="section-heading">
            <div>
              <span>EXPORT OVERVIEW</span>
              <h2>International Market Performance</h2>
            </div>
          </div>


          <div className="dashboard-feature-grid">

            <div className="dashboard-feature-card">

              <div className="feature-number">
                01
              </div>

              <h3>Country-wise Export</h3>

              <p>
                Track export activity and business
                distribution across different countries.
              </p>

              <span>
                Data will come from completed export
                transactions.
              </span>

            </div>


            <div className="dashboard-feature-card">

              <div className="feature-number">
                02
              </div>

              <h3>Top Export Markets</h3>

              <p>
                Identify countries generating the
                highest export business.
              </p>

              <span>
                Requires invoice and shipment data.
              </span>

            </div>


            <div className="dashboard-feature-card">

              <div className="feature-number">
                03
              </div>

              <h3>Monthly Export Performance</h3>

              <p>
                Analyze monthly sales and export
                performance over time.
              </p>

              <span>
                Will be calculated from invoices.
              </span>

            </div>


            <div className="dashboard-feature-card">

              <div className="feature-number">
                04
              </div>

              <h3>Sales / Export Value</h3>

              <p>
                Monitor total sales and export value
                generated by the company.
              </p>

              <span>
                Will be connected to invoice values.
              </span>

            </div>

          </div>

        </section>


        {/* ======================================
            PRODUCT OVERVIEW
        ======================================= */}

        <section className="dashboard-section">

          <div className="section-heading">

            <div>
              <span>PRODUCT OVERVIEW</span>
              <h2>Pharmaceutical Products</h2>
            </div>

            <button
              className="section-action-btn"
              onClick={() =>
                navigate("/admin/products")
              }
            >
              Manage Products
            </button>

          </div>


          <div className="overview-two-grid">

            <div className="overview-card">

              <span>Total Products</span>

              <strong>
                {displayValue(
  report?.productOverview?.totalProducts || 0
)}
              </strong>

              <p>
                Products currently available in
                the company catalog.
              </p>

            </div>


            <div className="overview-card">

              <span>Category-wise Products</span>

              <strong>
                —
              </strong>

              <p>
                Product category analytics will be
                connected to the product catalog.
              </p>

            </div>

          </div>

        </section>


        {/* ======================================
            ORDER / SHIPMENT OVERVIEW
        ======================================= */}

        <section className="dashboard-section">

          <div className="section-heading">

            <div>
              <span>ORDER / SHIPMENT OVERVIEW</span>
              <h2>Export Order Lifecycle</h2>
            </div>

          </div>


          <div className="lifecycle-grid">

            <div className="lifecycle-card">
              <strong>01</strong>
              <h3>Quotations</h3>
              <p>
                Commercial offers prepared for buyers.
              </p>
            </div>


            <div className="lifecycle-card">
              <strong>02</strong>
              <h3>Proforma Invoices</h3>
              <p>
                Proforma documentation for confirmed
                export orders.
              </p>
            </div>


            <div className="lifecycle-card">
              <strong>03</strong>
              <h3>Invoices</h3>
              <p>
                Final commercial invoices for export.
              </p>
            </div>


            <div className="lifecycle-card">
              <strong>04</strong>
              <h3>Packing Lists</h3>
              <p>
                Shipment-wise packing documentation.
              </p>
            </div>


            <div className="lifecycle-card">
              <strong>05</strong>
              <h3>Shipments</h3>
              <p>
                Track export shipment execution.
              </p>
            </div>

          </div>

        </section>


        {/* ======================================
            TEAM OVERVIEW
        ======================================= */}

        <section className="dashboard-section">

          <div className="section-heading">

            <div>
              <span>TEAM OVERVIEW</span>
              <h2>People & Task Performance</h2>
            </div>

          </div>


          <div className="overview-three-grid">

            <div className="overview-card">

              <span>Managers</span>

              <strong>
                {displayValue(
  report?.teamOverview?.managers || 0
)}
              </strong>

              <p>
                Managers currently registered
                in the system.
              </p>

            </div>


            <div className="overview-card">

              <span>Employees</span>

              <strong>
                {displayValue(
  report?.teamOverview?.employees || 0
)}
              </strong>

              <p>
                Employees assigned across teams.
              </p>

            </div>


            <div className="overview-card">

              <span>Task Performance</span>

             <strong>
  {displayValue(
    report?.teamOverview?.taskPerformance?.completed || 0
  )}
</strong>

<p>
  Completed tasks out of{" "}
  {displayValue(
    report?.teamOverview?.taskPerformance?.total || 0
  )}{" "}
  total tasks.
</p>

            </div>

          </div>

        </section>


        {/* ======================================
            QUICK ACTIONS
        ======================================= */}

        <section className="dashboard-section">

          <div className="section-heading">

            <div>
              <span>QUICK ACTIONS</span>
              <h2>Business Management</h2>
            </div>

          </div>


          <div className="quick-actions">

            <button
              onClick={() =>
                navigate("/admin/inquiries")
              }
            >
              Manage Inquiries / RFQs
            </button>


            <button
              onClick={() =>
                navigate("/admin/products")
              }
            >
              Manage Products
            </button>


            <button
              onClick={() =>
                navigate("/admin/users")
              }
            >
              Manage Users
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default AdminDashboard;