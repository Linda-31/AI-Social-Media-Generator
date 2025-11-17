import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../Styles/App.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Email: ${email}\nPassword: ${password}`);
  };

  return (
    <div className="login-container">
      <div className="row g-0">
     
        <div className="col-md-6 d-flex justify-content-center align-items-center form-section">
          <div className="w-75">
            
            <h3 className="fw-bold mb-3">Let's get your account set up</h3>
            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control input-box"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Create a Password</label>
                <input
                  type="password"
                  className="form-control input-box"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-dark w-100 py-2 fw-semibold"
              >
                Sign Up
              </button>

                         
            </form>
          </div>
        </div>

     
        <div className="col-md-6 d-flex align-items-center justify-content-center promo-section">
          <div className="text-center text-dark px-4">
            <h2 className="fw-bold mb-3">
              Jumpstart your next post with the <br /> Social Media Post
            
            </h2>
            <img
              src="./images/login.png"
              alt="Template preview"
              className="img-fluid mt-3 shadow-lg rounded-4"
              style={{ maxWidth: "90%" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
