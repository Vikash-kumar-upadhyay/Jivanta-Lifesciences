import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../services/api";

import "../styles/AdminCustomers.css";

/* =========================================================
   INITIAL FORM
========================================================= */

const INITIAL_FORM = {
  companyName: "",
  country: "",
  city: "",
  address: "",
  contactPerson: "",
  designation: "",
  email: "",
  phone: "",
  whatsapp: "",
  website: "",

  businessType: "Distributor",

  productsInterested: [],

  paymentTerms: "",
  preferredCurrency: "USD",
  incoterm: "",
  preferredPort: "",

  taxVatNumber: "",
  importLicenseNumber: "",

  status: "Prospect",
  source: "Website",

  lastContactDate: "",

  remarks: "",
};

/* =========================================================
   OPTIONS
========================================================= */

const BUSINESS_TYPES = [
  "Distributor",
  "Importer",
  "Wholesaler",
  "Pharmacy",
  "Hospital",
  "Manufacturer",
  "Government",
  "Trading Company",
  "Other",
];

const STATUSES = [
  "Active",
  "Inactive",
  "Prospect",
  "Blocked",
];

const SOURCES = [
  "Website",
  "IndiaMART",
  "Trade Fair",
  "Referral",
  "Email",
  "LinkedIn",
  "Cold Outreach",
  "Other",
];

const PRODUCT_OPTIONS = [
  "Atorvastatin",
  "Amlodipine",
  "Metformin",
  "Losartan",
  "Omeprazole",
  "Levothyroxine",
];

/* =========================================================
   HELPERS
========================================================= */

const normalizeCustomersResponse = (response) => {
  if (Array.isArray(response)) {
    return response;
  }

  if (Array.isArray(response?.customers)) {
    return response.customers;
  }

  if (Array.isArray(response?.data)) {
    return response.data;
  }

  if (Array.isArray(response?.data?.customers)) {
    return response.data.customers;
  }

  return [];
};

const getErrorMessage = (error, fallback) => {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    fallback
  );
};

const getCustomerId = (customer) => {
  return customer?._id || customer?.id;
};

/* =========================================================
   COMPONENT
========================================================= */

function AdminCustomers() {
  const navigate = useNavigate();

  /* =======================================================
     STATE
  ======================================================= */

  const [customers, setCustomers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [search, setSearch] = useState("");
  const [countryFilter, setCountryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [appliedSearch, setAppliedSearch] = useState("");
  const [appliedCountry, setAppliedCountry] = useState("");
  const [appliedStatus, setAppliedStatus] = useState("");

  const [modalType, setModalType] = useState(null);
  const [selectedCustomer, setSelectedCustomer] =
    useState(null);

  const [form, setForm] = useState(INITIAL_FORM);

  /* =======================================================
     LOAD CUSTOMERS
  ======================================================= */

  useEffect(() => {
    let cancelled = false;

    const fetchCustomers = async () => {
      try {
        const response = await getCustomers({
          search: appliedSearch,
          country: appliedCountry,
          status: appliedStatus,
        });

        if (!cancelled) {
          setCustomers(
            normalizeCustomersResponse(response)
          );
          setError("");
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          console.error(
            "Load customers error:",
            err
          );

          setError(
            getErrorMessage(
              err,
              "Unable to load customers."
            )
          );

          setCustomers([]);
          setLoading(false);
        }
      }
    };

    fetchCustomers();

    return () => {
      cancelled = true;
    };
  }, [
    appliedSearch,
    appliedCountry,
    appliedStatus,
  ]);

  /* =======================================================
     FILTERS
  ======================================================= */

  const applyFilters = () => {
    setLoading(true);

    setAppliedSearch(search.trim());
    setAppliedCountry(countryFilter);
    setAppliedStatus(statusFilter);

    setError("");
    setSuccess("");
  };

  const clearFilters = () => {
    setSearch("");
    setCountryFilter("");
    setStatusFilter("");

    setLoading(true);

    setAppliedSearch("");
    setAppliedCountry("");
    setAppliedStatus("");

    setError("");
    setSuccess("");
  };

  /* =======================================================
     COUNTRY LIST
  ======================================================= */

  const countries = useMemo(() => {
    const countrySet = new Set();

    customers.forEach((customer) => {
      if (customer?.country) {
        const country =
          String(customer.country).trim();

        if (country) {
          countrySet.add(country);
        }
      }
    });

    return [...countrySet].sort((a, b) =>
      a.localeCompare(b)
    );
  }, [customers]);

  /* =======================================================
     SUMMARY
  ======================================================= */

  const summary = useMemo(() => {
    const active = customers.filter(
      (customer) =>
        customer?.status === "Active"
    ).length;

    const prospects = customers.filter(
      (customer) =>
        customer?.status === "Prospect"
    ).length;

    const markets = new Set(
      customers
        .map((customer) => customer?.country)
        .filter(Boolean)
    ).size;

    return {
      total: customers.length,
      active,
      prospects,
      markets,
    };
  }, [customers]);

  /* =======================================================
     FORM CHANGE
  ======================================================= */

  const handleChange = (event) => {
    const {
      name,
      value,
    } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  /* =======================================================
     PRODUCT TOGGLE
  ======================================================= */

  const toggleProduct = (product) => {
    setForm((previous) => {
      const selected =
        previous.productsInterested.includes(
          product
        );

      return {
        ...previous,

        productsInterested: selected
          ? previous.productsInterested.filter(
              (item) => item !== product
            )
          : [
              ...previous.productsInterested,
              product,
            ],
      };
    });
  };

  /* =======================================================
     RESET FORM
  ======================================================= */

  const resetForm = () => {
    setForm({
      ...INITIAL_FORM,
      productsInterested: [],
    });
  };

  /* =======================================================
     ADD CUSTOMER
  ======================================================= */

  const openAddModal = () => {
    setSelectedCustomer(null);

    resetForm();

    setError("");
    setSuccess("");

    setModalType("add");
  };

  /* =======================================================
     EDIT CUSTOMER
  ======================================================= */

  const openEditModal = (customer) => {
    setSelectedCustomer(customer);

    setForm({
      companyName:
        customer?.companyName || "",

      country:
        customer?.country || "",

      city:
        customer?.city || "",

      address:
        customer?.address || "",

      contactPerson:
        customer?.contactPerson || "",

      designation:
        customer?.designation || "",

      email:
        customer?.email || "",

      phone:
        customer?.phone || "",

      whatsapp:
        customer?.whatsapp || "",

      website:
        customer?.website || "",

      businessType:
        customer?.businessType ||
        "Distributor",

      productsInterested:
        Array.isArray(
          customer?.productsInterested
        )
          ? customer.productsInterested
          : [],

      paymentTerms:
        customer?.paymentTerms || "",

      preferredCurrency:
        customer?.preferredCurrency ||
        "USD",

      incoterm:
        customer?.incoterm || "",

      preferredPort:
        customer?.preferredPort || "",

      taxVatNumber:
        customer?.taxVatNumber || "",

      importLicenseNumber:
        customer?.importLicenseNumber ||
        "",

      status:
        customer?.status ||
        "Prospect",

      source:
        customer?.source ||
        "Website",

      lastContactDate:
        customer?.lastContactDate
          ? String(
              customer.lastContactDate
            ).substring(0, 10)
          : "",

      remarks:
        customer?.remarks || "",
    });

    setError("");
    setSuccess("");

    setModalType("edit");
  };

  /* =======================================================
     VIEW CUSTOMER
  ======================================================= */

  const openViewModal = (customer) => {
    setSelectedCustomer(customer);

    setError("");
    setSuccess("");

    setModalType("view");
  };

  /* =======================================================
     CLOSE MODAL
  ======================================================= */

  const closeModal = () => {
    if (saving) {
      return;
    }

    setModalType(null);
    setSelectedCustomer(null);

    resetForm();

    setError("");
    setSuccess("");
  };

  /* =======================================================
     VALIDATION
  ======================================================= */

  const validateForm = () => {
    if (!form.companyName.trim()) {
      return "Company name is required.";
    }

    if (!form.country.trim()) {
      return "Country is required.";
    }

    if (!form.contactPerson.trim()) {
      return "Contact person is required.";
    }

    if (!form.email.trim()) {
      return "Email address is required.";
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !emailRegex.test(
        form.email.trim()
      )
    ) {
      return "Please enter a valid email address.";
    }

    return "";
  };

  /* =======================================================
     SUBMIT CUSTOMER
  ======================================================= */

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError =
      validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSaving(true);

      setError("");
      setSuccess("");

      const payload = {
        companyName:
          form.companyName.trim(),

        country:
          form.country.trim(),

        city:
          form.city.trim(),

        address:
          form.address.trim(),

        contactPerson:
          form.contactPerson.trim(),

        designation:
          form.designation.trim(),

        email:
          form.email.trim().toLowerCase(),

        phone:
          form.phone.trim(),

        whatsapp:
          form.whatsapp.trim(),

        website:
          form.website.trim(),

        businessType:
          form.businessType,

        productsInterested:
          Array.isArray(
            form.productsInterested
          )
            ? form.productsInterested
            : [],

        paymentTerms:
          form.paymentTerms.trim(),

        preferredCurrency:
          form.preferredCurrency
            .trim()
            .toUpperCase(),

        incoterm:
          form.incoterm
            .trim()
            .toUpperCase(),

        preferredPort:
          form.preferredPort.trim(),

        taxVatNumber:
          form.taxVatNumber.trim(),

        importLicenseNumber:
          form.importLicenseNumber.trim(),

        status:
          form.status,

        source:
          form.source,

        lastContactDate:
          form.lastContactDate || null,

        remarks:
          form.remarks.trim(),
      };

      if (modalType === "add") {
        await createCustomer(payload);

        setSuccess(
          "Customer added successfully."
        );
      }

      if (modalType === "edit") {
        const customerId =
          getCustomerId(
            selectedCustomer
          );

        if (!customerId) {
          throw new Error(
            "Customer ID is missing."
          );
        }

        await updateCustomer(
          customerId,
          payload
        );

        setSuccess(
          "Customer updated successfully."
        );
      }

      /*
       * Refresh the current list.
       * Direct call is outside useEffect,
       * so there is no setState-in-effect problem.
       */

      try {
        const response =
          await getCustomers({
            search: appliedSearch,
            country: appliedCountry,
            status: appliedStatus,
          });

        setCustomers(
          normalizeCustomersResponse(
            response
          )
        );
      } catch (refreshError) {
        console.error(
          "Refresh customers error:",
          refreshError
        );
      }

      window.setTimeout(() => {
        setModalType(null);
        setSelectedCustomer(null);

        resetForm();

        setSuccess("");
      }, 700);
    } catch (err) {
      console.error(
        "Save customer error:",
        err
      );

      setError(
        getErrorMessage(
          err,
          "Unable to save customer."
        )
      );
    } finally {
      setSaving(false);
    }
  };

  /* =======================================================
     DELETE CUSTOMER
  ======================================================= */

  const handleDelete = async (customer) => {
    const customerId =
      getCustomerId(customer);

    if (!customerId) {
      setError(
        "Customer ID is missing."
      );
      return;
    }

    const companyName =
      customer?.companyName ||
      "this customer";

    const confirmed =
      window.confirm(
        `Delete ${companyName}? This action cannot be undone.`
      );

    if (!confirmed) {
      return;
    }

    try {
      setError("");
      setSuccess("");

      await deleteCustomer(
        customerId
      );

      setSuccess(
        "Customer deleted successfully."
      );

      /*
       * Refresh list
       */

      const response =
        await getCustomers({
          search: appliedSearch,
          country: appliedCountry,
          status: appliedStatus,
        });

      setCustomers(
        normalizeCustomersResponse(
          response
        )
      );
    } catch (err) {
      console.error(
        "Delete customer error:",
        err
      );

      setError(
        getErrorMessage(
          err,
          "Unable to delete customer."
        )
      );
    }
  };

  /* =======================================================
     STATUS CLASS
  ======================================================= */

  const getStatusClass = (status) => {
    const normalized =
      String(status || "")
        .toLowerCase()
        .replace(/\s+/g, "-");

    return `customer-status ${normalized}`;
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div className="customers-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="customers-header">

        <div className="customers-header-content">

          <span className="customers-eyebrow">
            JIVANTA LIFESCIENCES
          </span>

          <h1>
            Customer & Buyer Management
          </h1>

          <p>
            Manage international buyers,
            customer relationships and
            export prospects from one place.
          </p>

        </div>

        <button
          type="button"
          className="customers-back-button"
          onClick={() =>
            navigate("/admin")
          }
        >
          ← Back to Dashboard
        </button>

      </header>

      {/* =================================================
          MAIN
      ================================================= */}

      <main className="customers-content">

        {/* =================================================
            SUMMARY
        ================================================= */}

        <section className="customer-summary-grid">

          <div className="customer-summary-card">

            <span>
              Total Buyers
            </span>

            <strong>
              {summary.total}
            </strong>

            <small>
              Customers in current view
            </small>

          </div>

          <div className="customer-summary-card">

            <span>
              Active Buyers
            </span>

            <strong>
              {summary.active}
            </strong>

            <small>
              Active export relationships
            </small>

          </div>

          <div className="customer-summary-card">

            <span>
              Prospects
            </span>

            <strong>
              {summary.prospects}
            </strong>

            <small>
              Potential export buyers
            </small>

          </div>

          <div className="customer-summary-card">

            <span>
              Markets
            </span>

            <strong>
              {summary.markets}
            </strong>

            <small>
              Countries represented
            </small>

          </div>

        </section>

        {/* =================================================
            ALERTS
        ================================================= */}

        {error && (
          <div className="customer-alert customer-alert-error">

            <strong>
              Error:
            </strong>

            <span>
              {error}
            </span>

          </div>
        )}

        {success && (
          <div className="customer-alert customer-alert-success">

            <strong>
              Success:
            </strong>

            <span>
              {success}
            </span>

          </div>
        )}

        {/* =================================================
            MANAGEMENT
        ================================================= */}

        <section className="customer-management-card">

          {/* =================================================
              TOOLBAR
          ================================================= */}

          <div className="customer-toolbar">

            <div className="customer-search-wrapper">

              <label htmlFor="customer-search">
                Search Buyers
              </label>

              <input
                id="customer-search"
                type="search"
                value={search}
                onChange={(event) =>
                  setSearch(
                    event.target.value
                  )
                }
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter"
                  ) {
                    applyFilters();
                  }
                }}
                placeholder="Company, buyer ID, contact or email..."
              />

            </div>

            <div className="customer-filter">

              <label htmlFor="country-filter">
                Country
              </label>

              <select
                id="country-filter"
                value={countryFilter}
                onChange={(event) =>
                  setCountryFilter(
                    event.target.value
                  )
                }
              >

                <option value="">
                  All Countries
                </option>

                {countries.map(
                  (country) => (
                    <option
                      key={country}
                      value={country}
                    >
                      {country}
                    </option>
                  )
                )}

              </select>

            </div>

            <div className="customer-filter">

              <label htmlFor="status-filter">
                Status
              </label>

              <select
                id="status-filter"
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(
                    event.target.value
                  )
                }
              >

                <option value="">
                  All Status
                </option>

                {STATUSES.map(
                  (status) => (
                    <option
                      key={status}
                      value={status}
                    >
                      {status}
                    </option>
                  )
                )}

              </select>

            </div>

            <div className="customer-toolbar-actions">

              <button
                type="button"
                className="apply-filter-button"
                onClick={applyFilters}
              >
                Apply Filters
              </button>

              <button
                type="button"
                className="clear-filter-button"
                onClick={clearFilters}
              >
                Clear
              </button>

              <button
                type="button"
                className="add-customer-button"
                onClick={openAddModal}
              >
                + Add Buyer
              </button>

            </div>

          </div>

          {/* =================================================
              TABLE
          ================================================= */}

          <div className="customer-table-wrapper">

            {loading ? (
              <div className="customer-empty-state">

                <div className="loading-spinner" />

                <strong>
                  Loading customers...
                </strong>

                <span>
                  Retrieving buyer records.
                </span>

              </div>
            ) : customers.length === 0 ? (
              <div className="customer-empty-state">

                <div className="empty-icon">
                  👥
                </div>

                <strong>
                  No customers found
                </strong>

                <span>
                  No buyer records match
                  the current filters.
                </span>

                <button
                  type="button"
                  className="empty-add-button"
                  onClick={openAddModal}
                >
                  + Add First Buyer
                </button>

              </div>
            ) : (
              <table className="customers-table">

                <thead>

                  <tr>

                    <th>
                      Buyer ID
                    </th>

                    <th>
                      Company
                    </th>

                    <th>
                      Country
                    </th>

                    <th>
                      Contact
                    </th>

                    <th>
                      Business Type
                    </th>

                    <th>
                      Status
                    </th>

                    <th>
                      Actions
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {customers.map(
                    (customer) => {

                      const customerId =
                        getCustomerId(
                          customer
                        );

                      return (
                        <tr
                          key={customerId}
                        >

                          <td>

                            <span className="buyer-id">
                              {customer?.buyerId ||
                                "—"}
                            </span>

                          </td>

                          <td>

                            <div className="company-cell">

                              <strong>
                                {customer?.companyName ||
                                  "—"}
                              </strong>

                              <span>
                                {customer?.email ||
                                  "—"}
                              </span>

                            </div>

                          </td>

                          <td>

                            <div className="country-cell">

                              <strong>
                                {customer?.country ||
                                  "—"}
                              </strong>

                              {customer?.city && (
                                <span>
                                  {customer.city}
                                </span>
                              )}

                            </div>

                          </td>

                          <td>

                            <div className="company-cell">

                              <strong>
                                {customer?.contactPerson ||
                                  "—"}
                              </strong>

                              <span>
                                {customer?.phone ||
                                  "—"}
                              </span>

                            </div>

                          </td>

                          <td>
                            {customer?.businessType ||
                              "—"}
                          </td>

                          <td>

                            <span
                              className={getStatusClass(
                                customer?.status
                              )}
                            >
                              {customer?.status ||
                                "—"}
                            </span>

                          </td>

                          <td>

                            <div className="customer-actions">

                              <button
                                type="button"
                                className="action-view"
                                onClick={() =>
                                  openViewModal(
                                    customer
                                  )
                                }
                              >
                                View
                              </button>

                              <button
                                type="button"
                                className="action-edit"
                                onClick={() =>
                                  openEditModal(
                                    customer
                                  )
                                }
                              >
                                Edit
                              </button>

                              <button
                                type="button"
                                className="action-delete"
                                onClick={() =>
                                  handleDelete(
                                    customer
                                  )
                                }
                              >
                                Delete
                              </button>

                            </div>

                          </td>

                        </tr>
                      );
                    }
                  )}

                </tbody>

              </table>
            )}

          </div>

        </section>

      </main>

      {/* =================================================
          ADD / EDIT MODAL
      ================================================= */}

      {(modalType === "add" ||
        modalType === "edit") && (

        <div
          className="customer-modal-overlay"
          onMouseDown={(event) => {

            if (
              event.target ===
              event.currentTarget
            ) {
              closeModal();
            }

          }}
        >

          <div
            className="customer-modal"
            onMouseDown={(event) =>
              event.stopPropagation()
            }
          >

            {/* MODAL HEADER */}

            <div className="customer-modal-header">

              <div>

                <span>
                  {modalType === "add"
                    ? "NEW BUYER"
                    : "UPDATE BUYER"}
                </span>

                <h2>
                  {modalType === "add"
                    ? "Add International Buyer"
                    : "Edit Buyer Information"}
                </h2>

                <p>
                  Maintain complete buyer
                  and export relationship
                  information.
                </p>

              </div>

              <button
                type="button"
                className="modal-close"
                onClick={closeModal}
                disabled={saving}
                aria-label="Close"
              >
                ×
              </button>

            </div>

            {/* FORM */}

            <form
              className="customer-form"
              onSubmit={handleSubmit}
            >

              {/* =================================================
                  COMPANY INFORMATION
              ================================================= */}

              <div className="form-section-title">

                <span>
                  01
                </span>

                <div>

                  <h3>
                    Company Information
                  </h3>

                  <p>
                    Primary buyer and
                    company details.
                  </p>

                </div>

              </div>

              <div className="form-grid">

                <div className="form-field form-field-wide">

                  <label htmlFor="companyName">
                    Company Name *
                  </label>

                  <input
                    id="companyName"
                    name="companyName"
                    value={form.companyName}
                    onChange={handleChange}
                    placeholder="Enter company name"
                    required
                  />

                </div>

                <div className="form-field">

                  <label htmlFor="country">
                    Country *
                  </label>

                  <input
                    id="country"
                    name="country"
                    value={form.country}
                    onChange={handleChange}
                    placeholder="e.g. UAE"
                    required
                  />

                </div>

                <div className="form-field">

                  <label htmlFor="city">
                    City
                  </label>

                  <input
                    id="city"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="City"
                  />

                </div>

                <div className="form-field form-field-wide">

                  <label htmlFor="address">
                    Business Address
                  </label>

                  <textarea
                    id="address"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Full business address"
                  />

                </div>

              </div>

              {/* =================================================
                  CONTACT INFORMATION
              ================================================= */}

              <div className="form-section-title">

                <span>
                  02
                </span>

                <div>

                  <h3>
                    Contact Information
                  </h3>

                  <p>
                    Decision-maker and
                    communication details.
                  </p>

                </div>

              </div>

              <div className="form-grid">

                <div className="form-field">

                  <label htmlFor="contactPerson">
                    Contact Person *
                  </label>

                  <input
                    id="contactPerson"
                    name="contactPerson"
                    value={form.contactPerson}
                    onChange={handleChange}
                    placeholder="Full name"
                    required
                  />

                </div>

                <div className="form-field">

                  <label htmlFor="designation">
                    Designation
                  </label>

                  <input
                    id="designation"
                    name="designation"
                    value={form.designation}
                    onChange={handleChange}
                    placeholder="Purchasing Manager"
                  />

                </div>

                <div className="form-field">

                  <label htmlFor="email">
                    Email *
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="buyer@company.com"
                    required
                  />

                </div>

                <div className="form-field">

                  <label htmlFor="phone">
                    Phone
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+971..."
                  />

                </div>

                <div className="form-field">

                  <label htmlFor="whatsapp">
                    WhatsApp
                  </label>

                  <input
                    id="whatsapp"
                    type="tel"
                    name="whatsapp"
                    value={form.whatsapp}
                    onChange={handleChange}
                    placeholder="+971..."
                  />

                </div>

                <div className="form-field">

                  <label htmlFor="website">
                    Website
                  </label>

                  <input
                    id="website"
                    type="url"
                    name="website"
                    value={form.website}
                    onChange={handleChange}
                    placeholder="https://company.com"
                  />

                </div>

              </div>

              {/* =================================================
                  BUSINESS PROFILE
              ================================================= */}

              <div className="form-section-title">

                <span>
                  03
                </span>

                <div>

                  <h3>
                    Business Profile
                  </h3>

                  <p>
                    Commercial information
                    about the buyer.
                  </p>

                </div>

              </div>

              <div className="form-grid">

                <div className="form-field">

                  <label htmlFor="businessType">
                    Business Type
                  </label>

                  <select
                    id="businessType"
                    name="businessType"
                    value={form.businessType}
                    onChange={handleChange}
                  >

                    {BUSINESS_TYPES.map(
                      (type) => (
                        <option
                          key={type}
                          value={type}
                        >
                          {type}
                        </option>
                      )
                    )}

                  </select>

                </div>

                <div className="form-field">

                  <label htmlFor="status">
                    Status
                  </label>

                  <select
                    id="status"
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >

                    {STATUSES.map(
                      (status) => (
                        <option
                          key={status}
                          value={status}
                        >
                          {status}
                        </option>
                      )
                    )}

                  </select>

                </div>

                <div className="form-field">

                  <label htmlFor="source">
                    Lead Source
                  </label>

                  <select
                    id="source"
                    name="source"
                    value={form.source}
                    onChange={handleChange}
                  >

                    {SOURCES.map(
                      (source) => (
                        <option
                          key={source}
                          value={source}
                        >
                          {source}
                        </option>
                      )
                    )}

                  </select>

                </div>

                <div className="form-field">

                  <label htmlFor="preferredCurrency">
                    Preferred Currency
                  </label>

                  <input
                    id="preferredCurrency"
                    name="preferredCurrency"
                    value={
                      form.preferredCurrency
                    }
                    onChange={handleChange}
                    placeholder="USD"
                  />

                </div>

                <div className="form-field">

                  <label htmlFor="paymentTerms">
                    Payment Terms
                  </label>

                  <input
                    id="paymentTerms"
                    name="paymentTerms"
                    value={form.paymentTerms}
                    onChange={handleChange}
                    placeholder="Advance / LC / TT"
                  />

                </div>

                <div className="form-field">

                  <label htmlFor="incoterm">
                    Incoterm
                  </label>

                  <input
                    id="incoterm"
                    name="incoterm"
                    value={form.incoterm}
                    onChange={handleChange}
                    placeholder="FOB / CIF / CFR"
                  />

                </div>

                <div className="form-field form-field-wide">

                  <label htmlFor="preferredPort">
                    Preferred Port
                  </label>

                  <input
                    id="preferredPort"
                    name="preferredPort"
                    value={
                      form.preferredPort
                    }
                    onChange={handleChange}
                    placeholder="Destination / preferred port"
                  />

                </div>

              </div>

              {/* =================================================
                  PRODUCTS
              ================================================= */}

              <div className="form-section-title">

                <span>
                  04
                </span>

                <div>

                  <h3>
                    Products of Interest
                  </h3>

                  <p>
                    Select products relevant
                    to this buyer.
                  </p>

                </div>

              </div>

              <div className="product-selector">

                {PRODUCT_OPTIONS.map(
                  (product) => {

                    const selected =
                      form.productsInterested.includes(
                        product
                      );

                    return (
                      <button
                        key={product}
                        type="button"
                        className={
                          selected
                            ? "product-chip selected"
                            : "product-chip"
                        }
                        onClick={() =>
                          toggleProduct(
                            product
                          )
                        }
                      >
                        {selected &&
                          "✓ "}

                        {product}
                      </button>
                    );
                  }
                )}

              </div>

              {/* =================================================
                  COMPLIANCE
              ================================================= */}

              <div className="form-section-title">

                <span>
                  05
                </span>

                <div>

                  <h3>
                    Compliance & Records
                  </h3>

                  <p>
                    Buyer identification and
                    import information.
                  </p>

                </div>

              </div>

              <div className="form-grid">

                <div className="form-field">

                  <label htmlFor="taxVatNumber">
                    Tax / VAT Number
                  </label>

                  <input
                    id="taxVatNumber"
                    name="taxVatNumber"
                    value={
                      form.taxVatNumber
                    }
                    onChange={handleChange}
                    placeholder="Tax / VAT number"
                  />

                </div>

                <div className="form-field">

                  <label htmlFor="importLicenseNumber">
                    Import License Number
                  </label>

                  <input
                    id="importLicenseNumber"
                    name="importLicenseNumber"
                    value={
                      form.importLicenseNumber
                    }
                    onChange={handleChange}
                    placeholder="Import license"
                  />

                </div>

                <div className="form-field">

                  <label htmlFor="lastContactDate">
                    Last Contact
                  </label>

                  <input
                    id="lastContactDate"
                    type="date"
                    name="lastContactDate"
                    value={
                      form.lastContactDate
                    }
                    onChange={handleChange}
                  />

                </div>

                <div className="form-field form-field-wide">

                  <label htmlFor="remarks">
                    Internal Remarks
                  </label>

                  <textarea
                    id="remarks"
                    name="remarks"
                    value={form.remarks}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Internal notes about this buyer..."
                  />

                </div>

              </div>

              {/* =================================================
                  FORM ALERT
              ================================================= */}

              {error && (
                <div className="customer-form-error">
                  {error}
                </div>
              )}

              {success && (
                <div className="customer-form-success">
                  {success}
                </div>
              )}

              {/* =================================================
                  FOOTER
              ================================================= */}

              <div className="customer-form-footer">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={closeModal}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-customer-button"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : modalType === "add"
                    ? "Create Buyer"
                    : "Save Changes"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* =================================================
          VIEW MODAL
      ================================================= */}

      {modalType === "view" &&
        selectedCustomer && (

          <div
            className="customer-modal-overlay"
            onMouseDown={(event) => {

              if (
                event.target ===
                event.currentTarget
              ) {
                closeModal();
              }

            }}
          >

            <div
              className="customer-view-modal"
              onMouseDown={(event) =>
                event.stopPropagation()
              }
            >

              <div className="customer-modal-header">

                <div>

                  <span>
                    {selectedCustomer.buyerId ||
                      "BUYER PROFILE"}
                  </span>

                  <h2>
                    {selectedCustomer.companyName ||
                      "Customer"}
                  </h2>

                  <p>
                    Buyer profile and export
                    relationship information.
                  </p>

                </div>

                <button
                  type="button"
                  className="modal-close"
                  onClick={closeModal}
                  aria-label="Close"
                >
                  ×
                </button>

              </div>

              <div className="customer-profile-body">

                <div className="customer-profile-grid">

                  <div>
                    <span>
                      Contact Person
                    </span>

                    <strong>
                      {selectedCustomer.contactPerson ||
                        "—"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Designation
                    </span>

                    <strong>
                      {selectedCustomer.designation ||
                        "—"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Email
                    </span>

                    <strong>
                      {selectedCustomer.email ||
                        "—"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Phone
                    </span>

                    <strong>
                      {selectedCustomer.phone ||
                        "—"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      WhatsApp
                    </span>

                    <strong>
                      {selectedCustomer.whatsapp ||
                        "—"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Website
                    </span>

                    <strong>
                      {selectedCustomer.website ||
                        "—"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Country
                    </span>

                    <strong>
                      {selectedCustomer.country ||
                        "—"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      City
                    </span>

                    <strong>
                      {selectedCustomer.city ||
                        "—"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Business Type
                    </span>

                    <strong>
                      {selectedCustomer.businessType ||
                        "—"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Status
                    </span>

                    <strong>
                      {selectedCustomer.status ||
                        "—"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Source
                    </span>

                    <strong>
                      {selectedCustomer.source ||
                        "—"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Currency
                    </span>

                    <strong>
                      {selectedCustomer.preferredCurrency ||
                        "—"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Payment Terms
                    </span>

                    <strong>
                      {selectedCustomer.paymentTerms ||
                        "—"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Incoterm
                    </span>

                    <strong>
                      {selectedCustomer.incoterm ||
                        "—"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Preferred Port
                    </span>

                    <strong>
                      {selectedCustomer.preferredPort ||
                        "—"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Tax / VAT
                    </span>

                    <strong>
                      {selectedCustomer.taxVatNumber ||
                        "—"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Import License
                    </span>

                    <strong>
                      {selectedCustomer.importLicenseNumber ||
                        "—"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Last Contact
                    </span>

                    <strong>
                      {selectedCustomer.lastContactDate
                        ? String(
                            selectedCustomer.lastContactDate
                          ).substring(0, 10)
                        : "—"}
                    </strong>
                  </div>

                </div>

                <div className="customer-view-section">

                  <span>
                    Business Address
                  </span>

                  <p>
                    {selectedCustomer.address ||
                      "—"}
                  </p>

                </div>

                <div className="customer-view-section">

                  <span>
                    Products Interested
                  </span>

                  <div className="customer-product-list">

                    {Array.isArray(
                      selectedCustomer.productsInterested
                    ) &&
                    selectedCustomer
                      .productsInterested
                      .length > 0 ? (

                      selectedCustomer
                        .productsInterested
                        .map(
                          (product) => (
                            <span
                              key={product}
                            >
                              {product}
                            </span>
                          )
                        )

                    ) : (

                      <span>
                        No products recorded
                      </span>

                    )}

                  </div>

                </div>

                <div className="customer-view-section">

                  <span>
                    Internal Remarks
                  </span>

                  <p>
                    {selectedCustomer.remarks ||
                      "—"}
                  </p>

                </div>

              </div>

              <div className="customer-view-footer">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={closeModal}
                >
                  Close
                </button>

                <button
                  type="button"
                  className="save-customer-button"
                  onClick={() =>
                    openEditModal(
                      selectedCustomer
                    )
                  }
                >
                  Edit Buyer
                </button>

              </div>

            </div>

          </div>
        )}

    </div>
  );
}

export default AdminCustomers;