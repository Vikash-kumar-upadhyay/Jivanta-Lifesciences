import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createInquiry } from "../services/api";
import "../styles/quote.css";

function Quote() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    contactPerson: "",
    companyName: "",
    email: "",
    phone: "",
    country: "",
    productName: "",
    quantity: "",
    requirement: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // ==========================================
  // HANDLE INPUT CHANGE
  // ==========================================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear messages while user is editing
    if (error) setError("");
    if (success) setSuccess("");
  };

  // ==========================================
  // FORM VALIDATION
  // ==========================================
  const validateForm = () => {
    if (!formData.contactPerson.trim()) {
      return "Please enter your full name.";
    }

    if (!formData.companyName.trim()) {
      return "Please enter your company name.";
    }

    if (!formData.email.trim()) {
      return "Please enter your email address.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      return "Please enter a valid email address.";
    }

    if (!formData.country.trim()) {
      return "Please enter your country.";
    }

    if (!formData.productName.trim()) {
      return "Please enter the required product.";
    }

    if (!formData.quantity.trim()) {
      return "Please enter the required quantity.";
    }

    if (!formData.requirement.trim()) {
      return "Please describe your requirements.";
    }

    return "";
  };

  // ==========================================
  // SUBMIT INQUIRY
  // ==========================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }

    try {
      // ========================================
      // SEND DATA TO BACKEND
      // ========================================
      await createInquiry({
        companyName: formData.companyName.trim(),
        contactPerson: formData.contactPerson.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        country: formData.country.trim(),
        productName: formData.productName.trim(),
        quantity: formData.quantity.trim(),
        requirement: formData.requirement.trim(),

        // Optional fields
        city: "",
        category: "",
        unit: "",
        dosageForm: "",
        packaging: "",
        source: "website",
        expectedDelivery: null,
      });

      // ========================================
      // SUCCESS
      // ========================================
      setSuccess(
        "Your inquiry has been submitted successfully. Our team will contact you soon."
      );

      // ========================================
      // RESET FORM
      // ========================================
      setFormData({
        contactPerson: "",
        companyName: "",
        email: "",
        phone: "",
        country: "",
        productName: "",
        quantity: "",
        requirement: "",
      });

      // Scroll to top of form
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (err) {
      console.error("Inquiry submission error:", err);

      setError(
        err?.message ||
          "Something went wrong while submitting your inquiry. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="quote-page">

      {/* ==========================================
          HERO SECTION
      ========================================== */}
      <section className="quote-hero">
        <div className="quote-hero-content">

          <span className="hero-badge">
            REQUEST A QUOTE
          </span>

          <h1>
            Tell Us Your
            <br />
            Pharmaceutical Requirements
          </h1>

          <p>
            Share your product requirements with
            Jivanta-Lifesciences and our team will
            get back to you.
          </p>

        </div>
      </section>

      {/* ==========================================
          MAIN QUOTE SECTION
      ========================================== */}
      <section className="quote-section">

        <div className="quote-container">

          {/* ========================================
              LEFT INFORMATION
          ======================================== */}
          <div className="quote-info">

            <span className="section-label">
              GET IN TOUCH
            </span>

            <h2>
              Request a Pharmaceutical Quote
            </h2>

            <p>
              Please provide your requirements below.
              Our team will review your inquiry and
              contact you with the appropriate details.
            </p>

            {/* ======================================
                SERVICE POINTS
            ====================================== */}
            <div className="quote-points">

              <div className="quote-point">
                <div className="point-icon">
                  ✓
                </div>

                <div>
                  <strong>
                    Quality Products
                  </strong>

                  <span>
                    Reliable pharmaceutical sourcing.
                  </span>
                </div>
              </div>

              <div className="quote-point">
                <div className="point-icon">
                  ✓
                </div>

                <div>
                  <strong>
                    Global Export Support
                  </strong>

                  <span>
                    Supporting international buyers.
                  </span>
                </div>
              </div>

              <div className="quote-point">
                <div className="point-icon">
                  ✓
                </div>

                <div>
                  <strong>
                    Professional Service
                  </strong>

                  <span>
                    Fast and reliable communication.
                  </span>
                </div>
              </div>

            </div>

          </div>

          {/* ========================================
              FORM CARD
          ======================================== */}
          <div className="quote-form-card">

            {/* ======================================
                SUCCESS MESSAGE
            ====================================== */}
            {success && (
              <div className="success-message">
                <span className="message-icon">
                  ✓
                </span>

                <div>
                  <strong>
                    Inquiry Submitted
                  </strong>

                  <p>
                    {success}
                  </p>
                </div>
              </div>
            )}

            {/* ======================================
                ERROR MESSAGE
            ====================================== */}
            {error && (
              <div className="error-message">
                <span className="message-icon">
                  !
                </span>

                <div>
                  <strong>
                    Submission Failed
                  </strong>

                  <p>
                    {error}
                  </p>
                </div>
              </div>
            )}

            {/* ======================================
                FORM
            ====================================== */}
            <form onSubmit={handleSubmit}>

              {/* ====================================
                  FULL NAME + COMPANY
              ==================================== */}
              <div className="form-row">

                <div className="form-group">

                  <label htmlFor="contactPerson">
                    Full Name <span>*</span>
                  </label>

                  <input
                    id="contactPerson"
                    type="text"
                    name="contactPerson"
                    value={formData.contactPerson}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    disabled={loading}
                    required
                  />

                </div>

                <div className="form-group">

                  <label htmlFor="companyName">
                    Company Name <span>*</span>
                  </label>

                  <input
                    id="companyName"
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Enter company name"
                    autoComplete="organization"
                    disabled={loading}
                    required
                  />

                </div>

              </div>

              {/* ====================================
                  EMAIL + PHONE
              ==================================== */}
              <div className="form-row">

                <div className="form-group">

                  <label htmlFor="email">
                    Email <span>*</span>
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    autoComplete="email"
                    disabled={loading}
                    required
                  />

                </div>

                <div className="form-group">

                  <label htmlFor="phone">
                    Phone
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    autoComplete="tel"
                    disabled={loading}
                  />

                </div>

              </div>

              {/* ====================================
                  COUNTRY + PRODUCT
              ==================================== */}
              <div className="form-row">

                <div className="form-group">

                  <label htmlFor="country">
                    Country <span>*</span>
                  </label>

                  <input
                    id="country"
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    placeholder="Enter country"
                    autoComplete="country-name"
                    disabled={loading}
                    required
                  />

                </div>

                <div className="form-group">

                  <label htmlFor="productName">
                    Product <span>*</span>
                  </label>

                  <input
                    id="productName"
                    type="text"
                    name="productName"
                    value={formData.productName}
                    onChange={handleChange}
                    placeholder="Enter required product"
                    disabled={loading}
                    required
                  />

                </div>

              </div>

              {/* ====================================
                  QUANTITY
              ==================================== */}
              <div className="form-group">

                <label htmlFor="quantity">
                  Required Quantity <span>*</span>
                </label>

                <input
                  id="quantity"
                  type="text"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="Example: 5000 tablets"
                  disabled={loading}
                  required
                />

              </div>

              {/* ====================================
                  REQUIREMENT / MESSAGE
              ==================================== */}
              <div className="form-group">

                <label htmlFor="requirement">
                  Message / Requirements <span>*</span>
                </label>

                <textarea
                  id="requirement"
                  name="requirement"
                  value={formData.requirement}
                  onChange={handleChange}
                  placeholder="Describe your product requirements, dosage, packaging, delivery requirements, etc."
                  rows="6"
                  disabled={loading}
                  required
                />

                <small className="field-hint">
                  Please provide as much information as possible
                  so our team can prepare an accurate response.
                </small>

              </div>

              {/* ====================================
                  ACTION BUTTONS
              ==================================== */}
              <div className="form-actions">

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => navigate("/products")}
                  disabled={loading}
                >
                  Back to Products
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="button-spinner"></span>
                      Submitting...
                    </>
                  ) : (
                    "Submit Inquiry"
                  )}
                </button>

              </div>

              {/* ====================================
                  PRIVACY NOTE
              ==================================== */}
              <div className="form-note">
                <span>🔒</span>
                <p>
                  Your information is kept confidential and
                  will only be used to respond to your inquiry.
                </p>
              </div>

            </form>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Quote;