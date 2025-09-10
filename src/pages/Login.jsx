import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="app-center">
      <div className="auth-card">
        <div className="brand">
          <div className="logo">T</div>
          <div className="title">TinyURL — Login</div>
        </div>

        <h2>Welcome Back</h2>
        <p className="lead">Login to access your dashboard.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <input className="input" name="email" type="email" placeholder="Email" required />
            <input className="input" name="password" type="password" placeholder="Password" required />
          </div>

          <button type="submit" className="btn btn-primary">Login</button>

          <div className="form-footer">
            <span>Don't have an account?</span>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
