import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function RegisterPage() {
  const { authUser, register, isLoading } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (authUser) {
      navigate("/profile", { replace: true });
    }
  }, [authUser, navigate]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await register(formData);
      navigate("/courses", { replace: true });
    } catch (requestError) {
      setError(requestError?.response?.data?.message || "Registration failed");
    }
  };

  return (
    <section>
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h2>Join Our Learning Community</h2>
            <p>Create your account and start your learning journey today</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                name="password"
                placeholder="Create a password (min. 6 characters)"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
              />
            </div>

            <div className="form-group">
              <label htmlFor="role">I am a</label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="student">Student - I want to learn</option>
                <option value="instructor">Instructor - I want to teach</option>
              </select>
            </div>

            {error && (
              <div className="error-message">
                <p className="error-text">{error}</p>
              </div>
            )}

            <button type="submit" disabled={isLoading} className="auth-button">
              {isLoading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Already have an account?{" "}
              <Link to="/login" className="auth-link">
                Sign in here
              </Link>
            </p>
          </div>
        </div>

        <div className="auth-sidebar">
          <div className="auth-welcome">
            <h3>Start Your Journey</h3>
            <p>Join thousands of learners and instructors in our growing community.</p>
            <div className="auth-features">
              <div className="feature-item">
                <span className="feature-icon">🎓</span>
                <span>Access quality courses</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">👥</span>
                <span>Learn from experts</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">📈</span>
                <span>Track your progress</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🏆</span>
                <span>Earn certificates</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RegisterPage;
