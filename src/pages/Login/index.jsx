import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { signIn } from "../../api/auth";
import {
  JWT_COOKIE_NAME,
  JWT_COOKIE_EXPIRY_DAYS,
} from "../../constants";
import "./index.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // user already logged -> Home.
  const jwtToken = Cookies.get(JWT_COOKIE_NAME);
  if (jwtToken) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsLoading(true);

    try {
      const token = await signIn(email, password);
      Cookies.set(JWT_COOKIE_NAME, token, {
        expires: JWT_COOKIE_EXPIRY_DAYS,
      });
      navigate("/");
    } catch (error) {
      setErrorMessage(error.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-brand-panel">
        <h1 className="login-brand-logo">NXTFLIX</h1>
        <p className="login-brand-tagline">
          Unlimited movies, shows and more. Watch anywhere. Cancel anytime.
        </p>
      </div>

      <div className="login-form-panel">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2 className="login-form-title">Sign In</h2>

          {errorMessage && (
            <p className="login-error-banner">{errorMessage}</p>
          )}

          <label className="login-label" htmlFor="email">
            Email [admin@example.com]
          </label>
          <input
            id="email"
            type="email"
            className="login-input"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label className="login-label" htmlFor="password">
            Password [admin123]
          </label>
          <input
            id="password"
            type="password"
            className="login-input"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button
            type="submit"
            className="login-submit-button"
            disabled={isLoading}
          >
            {isLoading ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
