import "../styles/quality.css";

function Quality() {
  return (
    <main className="quality-page">

      {/* HERO */}
      <section className="quality-hero">
        <div className="quality-hero-content">

          <span className="quality-badge">
            QUALITY ASSURANCE
          </span>

          <h1>
            Quality You Can
            <br />
            Trust Globally
          </h1>

          <p>
            We are committed to supporting pharmaceutical exports
            with reliable products, responsible sourcing and
            professional quality standards.
          </p>

        </div>
      </section>


      {/* QUALITY APPROACH */}
      <section className="quality-section">

        <div className="quality-container">

          <div className="quality-intro">

            <span className="quality-label">
              OUR QUALITY APPROACH
            </span>

            <h2>
              Focused on Quality,
              <br />
              Reliability & Consistency
            </h2>

            <p>
              Jivanta-Lifesciences focuses on maintaining reliable
              pharmaceutical sourcing and professional export
              practices for international buyers.
            </p>

          </div>


          <div className="quality-grid">

            <div className="quality-card">
              <div className="quality-icon">01</div>

              <h3>
                Reliable Sourcing
              </h3>

              <p>
                We focus on dependable pharmaceutical sourcing
                to support consistent supply requirements.
              </p>
            </div>


            <div className="quality-card">
              <div className="quality-icon">02</div>

              <h3>
                Product Quality
              </h3>

              <p>
                Product requirements are reviewed carefully
                according to buyer and market requirements.
              </p>
            </div>


            <div className="quality-card">
              <div className="quality-icon">03</div>

              <h3>
                Documentation
              </h3>

              <p>
                We maintain professional documentation practices
                to support smooth international trade processes.
              </p>
            </div>


            <div className="quality-card">
              <div className="quality-icon">04</div>

              <h3>
                Export Support
              </h3>

              <p>
                Our team supports buyers throughout the
                pharmaceutical sourcing and export process.
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* QUALITY CTA */}
      <section className="quality-cta">

        <div className="quality-cta-content">

          <span>
            PHARMACEUTICAL EXPORTS
          </span>

          <h2>
            Looking for a Reliable
            Pharmaceutical Supply Partner?
          </h2>

          <p>
            Share your requirements with our team.
          </p>

          <a href="/quote">
            Request a Quote
          </a>

        </div>

      </section>

    </main>
  );
}

export default Quality;