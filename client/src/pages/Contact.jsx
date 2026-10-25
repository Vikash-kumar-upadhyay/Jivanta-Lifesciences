import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/contact.css";

function Contact() {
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

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus({
      type: "",
      message: "",
    });

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to submit your inquiry.");
      }

      setStatus({
        type: "success",
        message:
          "Your inquiry has been submitted successfully. Our team will review your requirements.",
      });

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
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message ||
          "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="contact-page">
      {/* HERO */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-badge">
            GET IN TOUCH
          </span>

          <h1>
            Let's Build
            <br />
            Global Partnerships
          </h1>

          <p>
            Have a pharmaceutical sourcing or export requirement?
            Share your requirements with Jivanta-Lifesciences and
            our team will review your inquiry.
          </p>
        </div>

        <div className="contact-hero-circle contact-circle-one" />
        <div className="contact-hero-circle contact-circle-two" />
      </section>

      {/* CONTACT INFORMATION */}
      <section className="contact-information">
        <div className="contact-container">
          <div className="contact-heading">
            <span className="contact-eyebrow">
              CONTACT JIVANTA-LIFESCIENCES
            </span>

            <h2>
              Let's Discuss Your
              <br />
              Pharmaceutical Requirements
            </h2>

            <p>
              Whether you are looking for pharmaceutical products,
              export support or a long-term business relationship,
              send us your requirements and our team can discuss
              the next steps with you.
            </p>
          </div>

          <div className="contact-info-grid">
            <div className="contact-info-card">
              <div className="contact-info-icon">✉</div>

              <div>
                <span>Email</span>
                <h3>Business Enquiries</h3>
                <p>
                  Contact us through the enquiry form for product
                  and export-related requirements.
                </p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">↗</div>

              <div>
                <span>Global Business</span>
                <h3>Export Enquiries</h3>
                <p>
                  Share your destination country, product and
                  quantity requirements with our team.
                </p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">✓</div>

              <div>
                <span>Support</span>
                <h3>Requirement Review</h3>
                <p>
                  We review submitted requirements and coordinate
                  the next stage of the enquiry process.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="contact-form-section">
        <div className="contact-container contact-form-grid">
          <div className="contact-form-intro">
            <span className="contact-eyebrow">
              SEND AN ENQUIRY
            </span>

            <h2>
              Tell Us What
              <br />
              You Need
            </h2>

            <p>
              Provide the basic details about your company and
              pharmaceutical requirement. More information helps
              us understand your enquiry better.
            </p>

            <div className="contact-form-points">
              <div>
                <span>01</span>
                <p>Tell us about your company</p>
              </div>

              <div>
                <span>02</span>
                <p>Share your product requirement</p>
              </div>

              <div>
                <span>03</span>
                <p>Our team reviews your enquiry</p>
              </div>
            </div>

            <Link
              to="/quote"
              className="contact-quote-link"
            >
              Need a Detailed Quote?
              <span>→</span>
            </Link>
          </div>

          <div className="contact-form-card">
            <div className="contact-form-header">
              <span>BUSINESS ENQUIRY</span>
              <h3>Send Your Requirement</h3>
              <p>
                Fields marked with * are required.
              </p>
            </div>

            {status.message && (
              <div
                className={`contact-status contact-status-${status.type}`}
              >
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contactPerson">
                    Contact Person *
                  </label>

                  <input
                    id="contactPerson"
                    name="contactPerson"
                    type="text"
                    placeholder="Your name"
                    value={formData.contactPerson}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="companyName">
                    Company Name
                  </label>

                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    placeholder="Company name"
                    value={formData.companyName}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="email">
                    Business Email *
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="phone">
                    Phone / WhatsApp
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="country">
                    Destination Country *
                  </label>

                  <input
                    id="country"
                    name="country"
                    type="text"
                    placeholder="Country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="productName">
                    Product Required *
                  </label>

                  <input
                    id="productName"
                    name="productName"
                    type="text"
                    placeholder="Product name"
                    value={formData.productName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="quantity">
                    Required Quantity
                  </label>

                  <input
                    id="quantity"
                    name="quantity"
                    type="text"
                    placeholder="e.g. 10,000 units"
                    value={formData.quantity}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="requirement">
                  Your Requirement *
                </label>

                <textarea
                  id="requirement"
                  name="requirement"
                  rows="6"
                  placeholder="Tell us about your product, dosage form, packaging, quantity or other requirements..."
                  value={formData.requirement}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="contact-submit-button"
                disabled={loading}
              >
                {loading
                  ? "Submitting..."
                  : "Submit Business Enquiry"}

                {!loading && <span>→</span>}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="contact-bottom-cta">
        <div className="contact-container">
          <div className="contact-cta-card">
            <div>
              <span className="contact-eyebrow">
                JIVANTA-LIFESCIENCES
              </span>

              <h2>
                Have a Specific
                <br />
                Product Requirement?
              </h2>

              <p>
                Submit a detailed quote request with your
                pharmaceutical requirements.
              </p>
            </div>

            <Link
              to="/quote"
              className="contact-cta-button"
            >
              Request a Quote
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;