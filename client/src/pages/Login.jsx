import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  
const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  const cleanEmail = email.trim();

  if (!cleanEmail || !password) {
    setError("Email and password are required");
    return;
  }

  try {
    setLoading(true);

    const data = await loginUser(cleanEmail, password);

    // Validate API response before saving login data
    if (!data?.token || !data?.user || !data.user.role) {
      throw new Error("Invalid login response from server");
    }

    const role = data.user.role.toLowerCase();

    const dashboards = {
      admin: "/admin",
      manager: "/manager",
      employee: "/employee",
    };

    if (!dashboards[role]) {
      throw new Error("Invalid user role");
    }

    // Save only after successful response validation
    localStorage.setItem("token", data.token);
    localStorage.setItem(
      "user",
      JSON.stringify({ ...data.user, role })
    );

    if (rememberMe) {
      localStorage.setItem("rememberMe", "true");
    } else {
      localStorage.removeItem("rememberMe");
    }

    navigate(dashboards[role], { replace: true });

  } catch (error) {
    setError(error.message || "Login failed. Please try again.");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="login-page">

      {/* Decorative Background */}
      <div className="login-bg-circle login-bg-circle-one"></div>
      <div className="login-bg-circle login-bg-circle-two"></div>

      <div className="login-container">

        {/* ================= LEFT SIDE ================= */}
        <div className="login-intro">

          <div className="company-tag">
            PHARMACEUTICAL EXPORT COMPANY
          </div>

          <h1>
            Delivering
            <br />
            Health Solutions
            <br />
            <span>Worldwide</span>
          </h1>

          <p className="intro-description">
            Exporting high-quality pharmaceutical products to global markets,
            helping build a healthier tomorrow for everyone.
          </p>

          <div className="login-features">

            <div className="login-feature">
              <div className="feature-icon">🌐</div>

              <div>
                <h3>Global Reach</h3>
                <p>Serving Markets Worldwide</p>
              </div>
            </div>

            <div className="login-feature">
              <div className="feature-icon">✓</div>

              <div>
                <h3>Quality Assured</h3>
                <p>Committed to International Standards</p>
              </div>
            </div>

            <div className="login-feature">
              <div className="feature-icon">🤝</div>

              <div>
                <h3>Trusted Partnership</h3>
                <p>Building Long-Term Relationships</p>
              </div>
            </div>

          </div>

          <div className="login-slogan">
            HEALTH KNOWS NO BORDERS
            <div className="slogan-line"></div>
          </div>

          <div className="login-values">
            <span>Quality</span>
            <b>•</b>
            <span>Trust</span>
            <b>•</b>
            <span>Global Access</span>
          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="login-card">

          {/* Logo */}
          <div className="login-logo">
            <div className="logo-mark">
              J
            </div>
          </div>

          <div className="login-header">
            <h2>Jivanta-Lifesciences</h2>
            <p>Management Portal</p>
          </div>

          <div className="login-welcome">
            <h3>Welcome Back!</h3>

            <p>
              Login to access your account and manage operations.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div className="login-form-group">

              <label htmlFor="email">
                Email Address
              </label>

              <div className="login-input-wrapper">

                <span className="input-icon">
                  ✉
                </span>

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />

              </div>

            </div>

            {/* Password */}
            <div className="login-form-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="login-input-wrapper">

                <span className="input-icon">
                  🔒
                </span>

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? "◉" : "○"}
                </button>

              </div>

            </div>

            {/* Remember / Forgot */}
            <div className="login-options">

              <label className="remember-option">

                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />

                <span>Remember me</span>

              </label>

              <button
                type="button"
                className="forgot-password"
                onClick={() =>
                  setError("Please contact the administrator to reset your password.")
                }
              >
                Forgot password?
              </button>

            </div>

            {/* Error */}
            {error && (
              <div className="login-error">
                {error}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              <span>
                {loading ? "Logging in..." : "Login"}
              </span>

              {!loading && <span className="login-arrow">→</span>}
            </button>

          </form>

          {/* Footer */}
          <div className="login-card-footer">

            <div className="secure-divider">
              <span></span>
              <p>Secure Management Portal</p>
              <span></span>
            </div>

            <strong>Jivanta-Lifesciences</strong>

            <p>
              Exporting Health. Enriching Lives.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;