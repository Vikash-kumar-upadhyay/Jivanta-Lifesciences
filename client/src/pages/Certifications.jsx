import { Link } from "react-router-dom";
import "../styles/certifications.css";

function Certifications() {
  const complianceItems = [
    {
      title: "Quality Documentation",
      text: "Structured product and quality documentation to support transparent pharmaceutical export operations.",
    },
    {
      title: "Regulatory Awareness",
      text: "We consider destination-market requirements and documentation needs during the export process.",
    },
    {
      title: "Product Traceability",
      text: "Product information and supporting documentation are maintained to improve traceability throughout the supply process.",
    },
    {
      title: "Export Documentation",
      text: "Organized export documentation helps ensure a clear and professional process from inquiry to shipment.",
    },
  ];

  const frameworkItems = [
    "Product and supplier documentation",
    "Batch and product information",
    "Market-specific documentation requirements",
    "Export and shipment documentation",
    "Transparent communication with buyers",
    "Documentation support throughout the order process",
  ];

  return (
    <main className="certifications-page">
      {/* HERO */}
      <section className="certifications-hero">
        <div className="certifications-hero-overlay">
          <div className="certifications-hero-content">
            <span className="certifications-badge">
              QUALITY & COMPLIANCE
            </span>

            <h1>
              Built Around
              <br />
              Quality & Compliance
            </h1>

            <p>
              Our export operations are supported by structured quality
              practices, documentation and attention to market-specific
              requirements.
            </p>
          </div>
        </div>
      </section>

      {/* COMPLIANCE CARDS */}
      <section className="certifications-section">
        <div className="certifications-container">
          <div className="certifications-section-heading">
            <span className="certifications-eyebrow">
              OUR APPROACH
            </span>

            <h2>
              A Compliance-Focused
              <br />
              Export Approach
            </h2>

            <p>
              Jivanta-Lifesciences focuses on maintaining a structured and
              transparent approach to pharmaceutical sourcing, documentation
              and international supply.
            </p>
          </div>

          <div className="certifications-grid">
            {complianceItems.map((item, index) => (
              <article
                className="certification-card"
                key={item.title}
              >
                <div className="certification-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="certification-card-icon">
                  ✓
                </div>

                <h3>{item.title}</h3>

                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FRAMEWORK */}
      <section className="certifications-framework">
        <div className="certifications-container certifications-framework-grid">
          <div className="framework-content">
            <span className="certifications-eyebrow">
              QUALITY FRAMEWORK
            </span>

            <h2>
              Documentation That
              <br />
              Supports Global Trade
            </h2>

            <p>
              Pharmaceutical exports require accurate information and
              organized documentation. Our process is designed around these
              requirements to provide buyers with greater clarity and
              confidence.
            </p>

            <Link
              to="/quote"
              className="certifications-cta"
            >
              Discuss Your Requirements
              <span>→</span>
            </Link>
          </div>

          <div className="framework-list">
            {frameworkItems.map((item, index) => (
              <div
                className="framework-list-item"
                key={item}
              >
                <span className="framework-check">✓</span>

                <span>{item}</span>

                <small>
                  {String(index + 1).padStart(2, "0")}
                </small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="certifications-bottom-cta">
        <div className="certifications-container">
          <div className="certifications-cta-card">
            <div>
              <span className="certifications-eyebrow">
                JIVANTA-LIFESCIENCES
              </span>

              <h2>
                Looking for a Reliable
                <br />
                Pharmaceutical Export Partner?
              </h2>

              <p>
                Share your product and market requirements with our team.
              </p>
            </div>

            <Link
              to="/quote"
              className="certifications-cta certifications-cta-light"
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

export default Certifications;