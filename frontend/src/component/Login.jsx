import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { API_URL, getError } from "../config";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter your email and password");
      return;
    }

    setLoading(true);
    try {
      const result = await axios({
        url: `${API_URL}/user/login`,
        method: "POST",
        data: { email: email, password: password },
      });
      // keep the token so the user stays logged in
      localStorage.setItem("token", result.data.result.token);
      localStorage.setItem("user", JSON.stringify(result.data.result.user));

      if (result.data.result.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(getError(err));
    }
    setLoading(false);
  };

  return (
    <div className="page narrow">
      <div className="card form-card">
        <h1>Welcome back</h1>
        <p className="muted">Login to report and track problems in your community.</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button className="btn btn-primary btn-block" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="small center">
          New here? <Link className="link" to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
