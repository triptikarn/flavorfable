import "./Signup.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { User, Mail, Lock, Crown } from "lucide-react";
import logo from "../assets/logo.png";
function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const response = await fetch("https://flavorfable-backend.onrender.com/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Signup failed");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/account");
    } catch {
      setError("Backend is not running. Please start the server first.");
    }
  };

  return (
    <section className="auth">
      <div className="auth-card">
        {/* <img src="/logo.png" alt="FlavorFable Logo" className="auth-logo" /> */}
            <img src={logo} alt="FlavorFable" className="logo"/>
        <p className="auth-small">
          <Crown size={15} /> Join FlavorFable
        </p>

        <h2>Create Your Account</h2>
        <p className="auth-text">
          Create your account to save your favourite recipes and food stories.
        </p>

        <form className="auth-form" onSubmit={handleSignup}>
          <label>
            Full Name
            <span className="auth-input">
              <User size={18} />
              <input
                type="text"
                placeholder="Enter your full name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </span>
          </label>

          <label>
            Email
            <span className="auth-input">
              <Mail size={18} />
              <input
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </span>
          </label>

          <label>
            Password
            <span className="auth-input">
              <Lock size={18} />
              <input
                type="password"
                placeholder="Create a password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </span>
          </label>

          <label>
            Confirm Password
            <span className="auth-input">
              <Lock size={18} />
              <input
                type="password"
                placeholder="Enter password again"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </span>
          </label>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="auth-button">
            Sign Up
          </button>
        </form>

        <p className="auth-bottom">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </section>
  );
}

export default Signup;