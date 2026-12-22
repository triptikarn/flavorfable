import "./Auth.css";
import { Link } from "react-router-dom";
import { Mail, Crown, ArrowLeft } from "lucide-react";

function ForgotPassword() {
  return (
    <section className="auth">
      <div className="auth-card">
        {/* <img src="/logo.png" alt="FlavorFable Logo" className="auth-logo" /> */}

        <p className="auth-small">
          <Crown size={15} /> Forgot Password
        </p>

        <h2>Reset Your Password</h2>
        <p className="auth-text">
          Enter your email address and we will send you a link to reset your
          password.
        </p>

        <form
          className="auth-form"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Password reset link sent to your email");
          }}
        >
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

          <button type="submit" className="auth-button">
            Send Reset Link
          </button>
        </form>

        <p className="auth-bottom">
          <Link to="/login">
            <ArrowLeft size={15} /> Back to Login
          </Link>
        </p>
      </div>
    </section>
  );
}

export default ForgotPassword;