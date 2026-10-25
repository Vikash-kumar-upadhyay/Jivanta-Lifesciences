import { Link } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  return (
    <header className="public-navbar">

      <div className="navbar-container">

        {/* Logo / Company Name */}

        <Link
          to="/"
          className="navbar-brand"
        >
          <div className="brand-name">
            Jivanta-Lifesciences
          </div>

          <div className="brand-tagline">
            Pharmaceutical Exports
          </div>
        </Link>


        {/* Navigation */}

        <nav className="navbar-links">

          <Link to="/">
            Home
          </Link>

          <Link to="/about">
            About Us
          </Link>

          <Link to="/products">
            Products
          </Link>

          <Link to="/quality">
            Quality
          </Link>

          <Link to="/certifications">
            Certifications
          </Link>

          <Link to="/export-markets">
            Export Markets
          </Link>

          <Link to="/contact">
            Contact
          </Link>

        </nav>


        {/* CTA */}

        <Link
          to="/quote"
          className="navbar-quote-button"
        >
          Request a Quote
        </Link>

      </div>

    </header>
  );
}

export default Navbar;