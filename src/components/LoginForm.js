import React, { useState } from "react";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const loginHandler = (event) => {
    event.preventDefault();

    if (!email || !password) {
      setMessage("Please enter email and password.");
      return;
    }

    setMessage("Form submitted successfully!");
  };

  return (
    <div className="container" id="login">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-7 col-lg-5">
          <div className="card login-card shadow-lg">
            <div className="card-body p-4 p-md-5">
              <h2 className="text-center fw-bold mb-2">Welcome Back!</h2>

              <p className="text-center text-muted mb-4">
                Please login to your account
              </p>

              <form onSubmit={loginHandler}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Email Address
                  </label>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Password
                  </label>

                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                  />
                </div>

                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="remember"
                    />

                    <label className="form-check-label" htmlFor="remember">
                      Remember me
                    </label>
                  </div>

                  <a href="#login" className="text-decoration-none">
                    Forgot Password?
                  </a>
                </div>

                <button type="submit" className="btn btn-primary w-100 py-2">
                  Login
                </button>

                {message && (
                  <p className="text-center mt-3 mb-0" role="status">
                    {message}
                  </p>
                )}
              </form>

              <p className="text-center mt-4 mb-0">
                Don't have an account?{" "}
                <a href="#login" className="text-decoration-none fw-semibold">
                  Sign Up
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;