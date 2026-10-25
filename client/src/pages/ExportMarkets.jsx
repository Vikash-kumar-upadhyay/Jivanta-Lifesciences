import { Link } from "react-router-dom";
import "../styles/export-markets.css";

function ExportMarkets() {
  const marketRegions = [
    {
      number: "01",
      title: "Africa",
      text: "Supporting pharmaceutical supply opportunities across developing and emerging African markets.",
    },
    {
      number: "02",
      title: "Middle East",
      text: "Exploring pharmaceutical trade opportunities with buyers and distributors across the Middle East.",
    },
    {
      number: "03",
      title: "South Asia",
      text: "Building opportunities across nearby South Asian markets through reliable export coordination.",
    },
    {
      number: "04",
      title: "Global Markets",
      text: "Working towards expanding our international reach based on product, regulatory and market requirements.",
    },
  ];

  const capabilities = [
    "International buyer coordination",
    "Product and requirement evaluation",
    "Market-specific documentation support",
    "Export order coordination",
    "Packaging and shipment coordination",
    "Clear communication throughout the process",
  ];

  return (
    <main className="export-markets-page">
      {/* HERO */}
      <section className="export-markets-hero">
        <div className="export-markets-hero-content">
          <span className="export-markets-badge">
            GLOBAL EXPORT MARKETS
          </span>

          <h1>
            Connecting
            <br />
            Pharmaceutical Markets
          </h1>

          <p>
            Jivanta-Lifesciences is focused on building reliable
            pharmaceutical export relationships across international
            markets with a structured and transparent approach.
          </p>
        </div>

        <div className="export-markets-orbit export-orbit-one" />
        <div className="export-markets-orbit export-orbit-two" />
      </section>

      {/* INTRO */}
      <section className="export-markets-intro">
        <div className="export-markets-container export-intro-grid">
          <div>
            <span className="export-markets-eyebrow">
              OUR GLOBAL VISION
            </span>

            <h2>
              Building Long-Term
              <br />
              International Partnerships
            </h2>
          </div>

          <div>
            <p>
              Our objective is to connect pharmaceutical products with
              international buyers, distributors and business partners while
              maintaining a professional approach to sourcing, documentation
              and export coordination.
            </p>

            <p>
              Market selection depends on product requirements, applicable
              regulations, buyer needs and commercial opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* MARKET REGIONS */}
      <section className="export-markets-regions">
        <div className="export-markets-container">
          <div className="export-markets-heading">
            <span className="export-markets-eyebrow">
              MARKET FOCUS
            </span>

            <h2>
              Exploring Opportunities
              <br />
              Across Key Regions
            </h2>

            <p>
              We focus on identifying suitable markets and developing
              sustainable business relationships according to product and
              market requirements.
            </p>
          </div>

          <div className="export-region-grid">
            {marketRegions.map((region) => (
              <article
                className="export-region-card"
                key={region.title}
              >
                <span className="export-region-number">
                  {region.number}
                </span>

                <div className="export-region-line" />

                <h3>{region.title}</h3>

                <p>{region.text}</p>

                <span className="export-region-arrow">→</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXPORT CAPABILITIES */}
      <section className="export-capabilities">
        <div className="export-markets-container export-capabilities-grid">
          <div className="export-capabilities-content">
            <span className="export-markets-eyebrow">
              EXPORT CAPABILITIES
            </span>

            <h2>
              Structured Support
              <br />
              From Inquiry to Shipment
            </h2>

            <p>
              We aim to make international pharmaceutical trade more
              organized by coordinating key stages of the export process
              and keeping communication clear with our business partners.
            </p>

            <Link
              to="/quote"
              className="export-markets-button"
            >
              Start an Export Inquiry
              <span>→</span>
            </Link>
          </div>

          <div className="export-capability-list">
            {capabilities.map((item, index) => (
              <div
                className="export-capability-item"
                key={item}
              >
                <span className="export-capability-check">
                  ✓
                </span>

                <span className="export-capability-text">
                  {item}
                </span>

                <span className="export-capability-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERSHIP CTA */}
      <section className="export-markets-cta-section">
        <div className="export-markets-container">
          <div className="export-markets-cta-card">
            <div className="export-cta-content">
              <span className="export-markets-eyebrow">
                INTERNATIONAL PARTNERSHIPS
              </span>

              <h2>
                Looking to Source
                <br />
                Pharmaceutical Products?
              </h2>

              <p>
                Tell us about your product, quantity and destination
                market requirements. Our team can review your inquiry
                and discuss the next steps.
              </p>
            </div>

            <Link
              to="/quote"
              className="export-markets-cta-button"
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

export default ExportMarkets;