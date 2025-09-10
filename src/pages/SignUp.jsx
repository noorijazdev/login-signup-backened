import { useNavigate } from "react-router-dom";

export default function SignUp() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="app-center">
      <div className="auth-card">
        <h2>Create Account</h2>
        <p className="lead">Join us and manage your short links easily.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <input className="input" name="name" placeholder="Full name" required />
            <input className="input" name="email" type="email" placeholder="Email" required />
            <input className="input" name="password" type="password" placeholder="Password" required />
          </div>

          <button type="submit" className="btn btn-primary">Create Account</button>

          <div className="form-footer">
            <span>Already have an account?</span>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
