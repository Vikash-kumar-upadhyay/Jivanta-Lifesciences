import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/admin-inquiries.css";

function AdminInquiries() {
  const navigate = useNavigate();

  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [selectedInquiry, setSelectedInquiry] = useState(null);

  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // ==========================================
  // LOAD INQUIRIES
  // ==========================================

  const loadInquiries = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/inquiries",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to load inquiries"
        );
      }

      setInquiries(data.inquiries || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // LOAD ON PAGE OPEN
  // ==========================================

  useEffect(() => {
    loadInquiries();
  }, []);

  // ==========================================
  // UPDATE STATUS
  // ==========================================

  const handleStatusChange = async (id, status) => {
    try {
      setUpdatingId(id);

      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/inquiries/${id}`,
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
          data.message || "Failed to update inquiry"
        );
      }

      setInquiries((previousInquiries) =>
        previousInquiries.map((inquiry) =>
          inquiry._id === id
            ? {
                ...inquiry,
                status: data.inquiry.status,
              }
            : inquiry
        )
      );

      if (
        selectedInquiry &&
        selectedInquiry._id === id
      ) {
        setSelectedInquiry(data.inquiry);
      }
    } catch (error) {
      alert(error.message);
    } finally {
      setUpdatingId(null);
    }
  };

  // ==========================================
  // DELETE INQUIRY
  // ==========================================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this inquiry/RFQ?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(id);

      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/inquiries/${id}`,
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
          data.message || "Failed to delete inquiry"
        );
      }

      setInquiries((previousInquiries) =>
        previousInquiries.filter(
          (inquiry) => inquiry._id !== id
        )
      );

      setSelectedInquiry(null);

      alert("Inquiry deleted successfully.");
    } catch (error) {
      alert(error.message);
    } finally {
      setDeletingId(null);
    }
  };

  // ==========================================
  // SEARCH + FILTER
  // ==========================================

  const filteredInquiries = inquiries.filter(
    (inquiry) => {
      const searchText = search
        .toLowerCase()
        .trim();

      const matchesSearch =
        !searchText ||
        inquiry.inquiryNumber
          ?.toLowerCase()
          .includes(searchText) ||
        inquiry.companyName
          ?.toLowerCase()
          .includes(searchText) ||
        inquiry.contactPerson
          ?.toLowerCase()
          .includes(searchText) ||
        inquiry.country
          ?.toLowerCase()
          .includes(searchText) ||
        inquiry.productName
          ?.toLowerCase()
          .includes(searchText);

      const matchesStatus =
        statusFilter === "all" ||
        inquiry.status === statusFilter;

      return matchesSearch && matchesStatus;
    }
  );

  // ==========================================
  // STATUS COUNTS
  // ==========================================

  const totalCount = inquiries.length;

  const newCount = inquiries.filter(
    (inquiry) => inquiry.status === "new"
  ).length;

  const inProgressCount = inquiries.filter(
    (inquiry) => inquiry.status === "in-progress"
  ).length;

  const quotedCount = inquiries.filter(
    (inquiry) => inquiry.status === "quoted"
  ).length;

  const wonCount = inquiries.filter(
    (inquiry) => inquiry.status === "won"
  ).length;

  const lostCount = inquiries.filter(
    (inquiry) => inquiry.status === "lost"
  ).length;

  // ==========================================
  // FORMAT DATE
  // ==========================================

  const formatDate = (date) => {
    if (!date) {
      return "-";
    }

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  // ==========================================
  // STATUS LABEL
  // ==========================================

  const getStatusLabel = (status) => {
    const labels = {
      new: "New",
      "in-progress": "In Progress",
      quoted: "Quoted",
      won: "Won",
      lost: "Lost",
      closed: "Closed",
    };

    return labels[status] || status;
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="admin-inquiries-page">

      {/* ======================================
          HEADER
      ======================================= */}

      <header className="admin-inquiries-header">

        <div>
          <h1>Inquiry / RFQ Management</h1>

          <p>
            Manage buyer inquiries and export
            requirements.
          </p>
        </div>

        <button
          className="back-dashboard-button"
          onClick={() => navigate("/admin")}
        >
          Back to Dashboard
        </button>

      </header>


      <main className="admin-inquiries-content">

        {/* ======================================
            SUMMARY CARDS
        ======================================= */}

        <section className="inquiry-summary-grid">

          <div className="inquiry-summary-card">
            <span>Total RFQs</span>
            <strong>{totalCount}</strong>
            <small>All buyer inquiries</small>
          </div>


          <div className="inquiry-summary-card">
            <span>New</span>
            <strong>{newCount}</strong>
            <small>New inquiries</small>
          </div>


          <div className="inquiry-summary-card">
            <span>In Progress</span>
            <strong>{inProgressCount}</strong>
            <small>Currently processing</small>
          </div>


          <div className="inquiry-summary-card">
            <span>Quoted</span>
            <strong>{quotedCount}</strong>
            <small>Quotation submitted</small>
          </div>


          <div className="inquiry-summary-card">
            <span>Won</span>
            <strong>{wonCount}</strong>
            <small>Converted business</small>
          </div>


          <div className="inquiry-summary-card">
            <span>Lost</span>
            <strong>{lostCount}</strong>
            <small>Lost opportunities</small>
          </div>

        </section>


        {/* ======================================
            SEARCH / FILTER
        ======================================= */}

        <section className="inquiry-controls">

          <div className="inquiry-search">

            <input
              type="text"
              placeholder="Search RFQ, company, country or product..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>


          <div className="inquiry-filter">

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
            >

              <option value="all">
                All Status
              </option>

              <option value="new">
                New
              </option>

              <option value="in-progress">
                In Progress
              </option>

              <option value="quoted">
                Quoted
              </option>

              <option value="won">
                Won
              </option>

              <option value="lost">
                Lost
              </option>

              <option value="closed">
                Closed
              </option>

            </select>

          </div>


          <button
            className="refresh-inquiries-button"
            onClick={loadInquiries}
          >
            Refresh
          </button>

        </section>


        {/* ======================================
            ERROR
        ======================================= */}

        {error && (
          <div className="inquiry-error">
            {error}
          </div>
        )}


        {/* ======================================
            TABLE
        ======================================= */}

        <section className="inquiry-table-card">

          <div className="inquiry-table-header">

            <div>
              <h2>Buyer Inquiries / RFQs</h2>

              <p>
                Showing{" "}
                <strong>
                  {filteredInquiries.length}
                </strong>{" "}
                of{" "}
                <strong>{totalCount}</strong>{" "}
                inquiries
              </p>
            </div>

          </div>


          {loading ? (
            <div className="inquiry-loading">
              Loading inquiries...
            </div>
          ) : filteredInquiries.length === 0 ? (
            <div className="inquiry-empty">
              <h3>No inquiries found</h3>

              <p>
                No RFQs match the current search
                or filter.
              </p>
            </div>
          ) : (

            <div className="inquiry-table-wrapper">

              <table className="inquiry-table">

                <thead>

                  <tr>
                    <th>#</th>
                    <th>RFQ Number</th>
                    <th>Buyer</th>
                    <th>Country</th>
                    <th>Product</th>
                    <th>Quantity</th>
                    <th>Source</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>

                </thead>


                <tbody>

                  {filteredInquiries.map(
                    (inquiry, index) => (

                      <tr key={inquiry._id}>

                        <td>
                          {index + 1}
                        </td>


                        <td>
                          <strong className="rfq-number">
                            {inquiry.inquiryNumber}
                          </strong>
                        </td>


                        <td>

                          <div className="buyer-cell">

                            <strong>
                              {inquiry.companyName}
                            </strong>

                            <span>
                              {inquiry.contactPerson}
                            </span>

                          </div>

                        </td>


                        <td>
                          {inquiry.country}
                        </td>


                        <td>

                          <div className="product-cell">

                            <strong>
                              {inquiry.productName}
                            </strong>

                            {inquiry.category && (
                              <span>
                                {inquiry.category}
                              </span>
                            )}

                          </div>

                        </td>


                        <td>
                          {inquiry.quantity}{" "}
                          {inquiry.unit || ""}
                        </td>


                        <td>
                          <span className="source-badge">
                            {inquiry.source}
                          </span>
                        </td>


                        <td>

                          <select
                            className={`status-select status-${inquiry.status}`}
                            value={inquiry.status}
                            disabled={
                              updatingId ===
                              inquiry._id
                            }
                            onChange={(e) =>
                              handleStatusChange(
                                inquiry._id,
                                e.target.value
                              )
                            }
                          >

                            <option value="new">
                              New
                            </option>

                            <option value="in-progress">
                              In Progress
                            </option>

                            <option value="quoted">
                              Quoted
                            </option>

                            <option value="won">
                              Won
                            </option>

                            <option value="lost">
                              Lost
                            </option>

                            <option value="closed">
                              Closed
                            </option>

                          </select>

                        </td>


                        <td>
                          {formatDate(
                            inquiry.inquiryDate
                          )}
                        </td>


                        <td>

                          <div className="inquiry-actions">

                            <button
                              className="view-inquiry-button"
                              onClick={() =>
                                setSelectedInquiry(
                                  inquiry
                                )
                              }
                            >
                              View
                            </button>


                            <button
                              className="delete-inquiry-button"
                              disabled={
                                deletingId ===
                                inquiry._id
                              }
                              onClick={() =>
                                handleDelete(
                                  inquiry._id
                                )
                              }
                            >
                              {deletingId ===
                              inquiry._id
                                ? "Deleting..."
                                : "Delete"}
                            </button>

                          </div>

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>

          )}

        </section>

      </main>


      {/* ======================================
          INQUIRY DETAILS MODAL
      ======================================= */}

      {selectedInquiry && (

        <div
          className="inquiry-modal-overlay"
          onClick={() =>
            setSelectedInquiry(null)
          }
        >

          <div
            className="inquiry-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="inquiry-modal-header">

              <div>

                <h2>
                  Inquiry / RFQ Details
                </h2>

                <p>
                  {selectedInquiry.inquiryNumber}
                </p>

              </div>


              <button
                className="close-inquiry-modal"
                onClick={() =>
                  setSelectedInquiry(null)
                }
              >
                ×
              </button>

            </div>


            <div className="inquiry-modal-body">

              {/* BUYER */}

              <div className="inquiry-detail-section">

                <h3>Buyer Information</h3>

                <div className="inquiry-detail-grid">

                  <div>
                    <span>Company</span>
                    <strong>
                      {selectedInquiry.companyName}
                    </strong>
                  </div>

                  <div>
                    <span>Contact Person</span>
                    <strong>
                      {selectedInquiry.contactPerson}
                    </strong>
                  </div>

                  <div>
                    <span>Email</span>
                    <strong>
                      {selectedInquiry.email}
                    </strong>
                  </div>

                  <div>
                    <span>Phone</span>
                    <strong>
                      {selectedInquiry.phone || "-"}
                    </strong>
                  </div>

                  <div>
                    <span>Country</span>
                    <strong>
                      {selectedInquiry.country}
                    </strong>
                  </div>

                  <div>
                    <span>City</span>
                    <strong>
                      {selectedInquiry.city || "-"}
                    </strong>
                  </div>

                </div>

              </div>


              {/* PRODUCT */}

              <div className="inquiry-detail-section">

                <h3>Product Requirement</h3>

                <div className="inquiry-detail-grid">

                  <div>
                    <span>Product</span>
                    <strong>
                      {selectedInquiry.productName}
                    </strong>
                  </div>

                  <div>
                    <span>Category</span>
                    <strong>
                      {selectedInquiry.category || "-"}
                    </strong>
                  </div>

                  <div>
                    <span>Quantity</span>
                    <strong>
                      {selectedInquiry.quantity}{" "}
                      {selectedInquiry.unit || ""}
                    </strong>
                  </div>

                  <div>
                    <span>Dosage Form</span>
                    <strong>
                      {selectedInquiry.dosageForm ||
                        "-"}
                    </strong>
                  </div>

                  <div>
                    <span>Packaging</span>
                    <strong>
                      {selectedInquiry.packaging ||
                        "-"}
                    </strong>
                  </div>

                  <div>
                    <span>Expected Delivery</span>
                    <strong>
                      {formatDate(
                        selectedInquiry.expectedDelivery
                      )}
                    </strong>
                  </div>

                </div>

              </div>


              {/* BUSINESS */}

              <div className="inquiry-detail-section">

                <h3>Business Information</h3>

                <div className="inquiry-detail-grid">

                  <div>
                    <span>RFQ Number</span>
                    <strong>
                      {selectedInquiry.inquiryNumber}
                    </strong>
                  </div>

                  <div>
                    <span>Source</span>
                    <strong>
                      {selectedInquiry.source}
                    </strong>
                  </div>

                  <div>
                    <span>Status</span>
                    <strong>
                      {getStatusLabel(
                        selectedInquiry.status
                      )}
                    </strong>
                  </div>

                  <div>
                    <span>Inquiry Date</span>
                    <strong>
                      {formatDate(
                        selectedInquiry.inquiryDate
                      )}
                    </strong>
                  </div>

                </div>

              </div>


              {/* REQUIREMENT */}

              <div className="inquiry-detail-section">

                <h3>Buyer Requirement</h3>

                <div className="requirement-box">
                  {selectedInquiry.requirement}
                </div>

              </div>

            </div>


            <div className="inquiry-modal-footer">

              <button
                className="close-modal-button"
                onClick={() =>
                  setSelectedInquiry(null)
                }
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default AdminInquiries;