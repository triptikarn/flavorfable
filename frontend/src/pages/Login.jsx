import "./Auth.css";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Crown } from "lucide-react";
import logo from "../assets/logo.png";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/account");
  };

  return (
    <section className="auth">
      <div className="auth-card">
        {/* <img src="/logo.png" alt="FlavorFable Logo" className="auth-logo" /> */}
<img src={logo} alt="FlavorFable" className="logo"/>
        <p className="auth-small">
          {/* <Crown size={15} /> Welcome back */}
        </p>

        <h2>Login to FlavorFable</h2>
        <p className="auth-text">
          Login to save your favourite recipes and food stories.
        </p>

        <form className="auth-form" onSubmit={handleLogin}>
          <label>
            Email
            <span className="auth-input">
              <Mail size={18} />
              <input
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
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
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
            </span>
          </label>

          <p className="auth-forgot">
            <Link to="/forgot-password">Forgot Password?</Link>
          </p>

          <button type="submit" className="auth-button">
            Login
          </button>
        </form>

        <p className="auth-bottom">
          New to FlavorFable? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </section>
  );
}

export default Login;