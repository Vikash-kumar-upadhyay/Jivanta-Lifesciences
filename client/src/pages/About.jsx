import { useNavigate } from "react-router-dom";
import "../styles/about.css";

function About() {
  const navigate = useNavigate();

  return (
    <div className="about-page">

      {/* =========================
          ABOUT HERO
      ========================= */}

      <section className="about-hero">

        <div className="about-hero-content">

          <span className="about-eyebrow">
            ABOUT JIVANTA-LIFESCIENCES
          </span>

          <h1>
            Connecting Quality
            <br />
            Healthcare to Global Markets
          </h1>

          <p>
            Jivanta-Lifesciences is focused on supporting
            pharmaceutical trade through reliable products,
            professional service and long-term international
            partnerships.
          </p>

        </div>

      </section>


      {/* =========================
          WHO WE ARE
      ========================= */}

      <section className="about-section">

        <div className="about-two-column">

          <div className="about-section-label">
            <span>WHO WE ARE</span>
          </div>

          <div className="about-section-content">

            <h2>
              A Professional Pharmaceutical
              Export Partner
            </h2>

            <p>
              Jivanta-Lifesciences is a pharmaceutical export
              company focused on serving international buyers
              with dependable sourcing and supply solutions.
            </p>

            <p>
              We aim to make pharmaceutical procurement simpler
              by understanding buyer requirements, coordinating
              product sourcing and supporting smooth export
              transactions.
            </p>

            <p>
              Our approach is built around professionalism,
              transparent communication, product-focused
              service and long-term business relationships.
            </p>

          </div>

        </div>

      </section>


      {/* =========================
          MISSION / VISION
      ========================= */}

      <section className="mission-section">

        <div className="mission-grid">

          <div className="mission-card">

            <div className="mission-number">
              01
            </div>

            <h3>Our Mission</h3>

            <p>
              To provide reliable pharmaceutical export
              solutions that help international buyers
              access suitable products through professional
              and responsive business support.
            </p>

          </div>


          <div className="mission-card">

            <div className="mission-number">
              02
            </div>

            <h3>Our Vision</h3>

            <p>
              To build lasting international partnerships
              and become a trusted name in pharmaceutical
              export and global healthcare supply.
            </p>

          </div>

        </div>

      </section>


      {/* =========================
          WHY CHOOSE US
      ========================= */}

      <section className="why-section">

        <div className="why-heading">

          <span>
            WHY JIVANTA-LIFESCIENCES
          </span>

          <h2>
            Built Around Reliability
            and Professional Service
          </h2>

          <p>
            We focus on the fundamentals that matter to
            international pharmaceutical buyers.
          </p>

        </div>


        <div className="why-grid">

          <div className="why-card">

            <div className="why-icon">
              01
            </div>

            <h3>
              Buyer-Focused Approach
            </h3>

            <p>
              We work to understand product requirements
              and provide suitable sourcing support.
            </p>

          </div>


          <div className="why-card">

            <div className="why-icon">
              02
            </div>

            <h3>
              Reliable Coordination
            </h3>

            <p>
              Professional communication and coordination
              throughout the enquiry and order process.
            </p>

          </div>


          <div className="why-card">

            <div className="why-icon">
              03
            </div>

            <h3>
              International Focus
            </h3>

            <p>
              Our business approach is designed around the
              requirements of international pharmaceutical buyers.
            </p>

          </div>


          <div className="why-card">

            <div className="why-icon">
              04
            </div>

            <h3>
              Long-Term Partnerships
            </h3>

            <p>
              We value dependable relationships and aim to
              build lasting partnerships with our customers.
            </p>

          </div>

        </div>

      </section>


      {/* =========================
          CTA
      ========================= */}

      <section className="about-cta">

        <div>

          <span>
            LET'S WORK TOGETHER
          </span>

          <h2>
            Looking for a Pharmaceutical
            Export Partner?
          </h2>

          <p>
            Tell us about your product requirements and
            our team can assist with your enquiry.
          </p>

        </div>

        <button
          onClick={() => navigate("/quote")}
        >
          Request a Quote
        </button>

      </section>

    </div>
  );
}

export default About;