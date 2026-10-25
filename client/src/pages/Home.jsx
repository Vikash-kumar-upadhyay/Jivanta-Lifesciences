import { useNavigate } from "react-router-dom";
import "../styles/home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="public-home">

      {/* =========================
          HERO SECTION
      ========================= */}

      <section className="hero-section">

        <div className="hero-content">

          <span className="hero-badge">
            PHARMACEUTICAL EXPORTS
          </span>

          <h1>
            Trusted Pharmaceutical
            <br />
            Export Partner
          </h1>

          <p>
            Jivanta-Lifesciences is committed to delivering
            quality pharmaceutical products and reliable
            healthcare solutions to global markets.
          </p>

          <div className="hero-buttons">

            <button
              className="primary-button"
              onClick={() => navigate("/products")}
            >
              Explore Products
            </button>

            <button
              className="secondary-button"
              onClick={() => navigate("/quote")}
            >
              Request a Quote
            </button>

          </div>

        </div>

      </section>


      {/* =========================
          TRUST SECTION
      ========================= */}

      <section className="trust-section">

        <div className="section-heading">

          <span>WHY JIVANTA-LIFESCIENCES</span>

          <h2>
            Your Trusted Partner in
            Pharmaceutical Exports
          </h2>

          <p>
            We focus on quality, reliability and professional
            service to support pharmaceutical buyers across
            international markets.
          </p>

        </div>


        <div className="trust-grid">

          <div className="trust-card">
            <h3>Quality Focused</h3>
            <p>
              Strong focus on product quality and consistent
              standards across our pharmaceutical portfolio.
            </p>
          </div>


          <div className="trust-card">
            <h3>Global Reach</h3>
            <p>
              Supporting international buyers with reliable
              pharmaceutical export solutions.
            </p>
          </div>


          <div className="trust-card">
            <h3>Reliable Supply</h3>
            <p>
              Professional coordination and dependable supply
              support for international requirements.
            </p>
          </div>


          <div className="trust-card">
            <h3>Customer Focus</h3>
            <p>
              We aim to build long-term relationships with
              our global pharmaceutical partners.
            </p>
          </div>

        </div>

      </section>


      {/* =========================
          CTA
      ========================= */}

      <section className="home-cta">

        <h2>
          Looking for a Reliable Pharmaceutical
          Export Partner?
        </h2>

        <p>
          Share your product requirements with our team.
        </p>

        <button
          onClick={() => navigate("/quote")}
        >
          Send Your Inquiry
        </button>

      </section>

    </div>
  );
}

export default Home;