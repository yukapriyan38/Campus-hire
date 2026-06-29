
import React, { useState } from "react";
import "./App.css";

import StudentDashboard from "./StudentDashboard";
import RecruiterDashboard from "./RecruiterDashboard";
import AdminDashboard from "./AdminDashboard";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState("student");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [loggedUser, setLoggedUser] = useState(null);
  const [error, setError] = useState("");

  // Handle Input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // REGISTER
  const handleRegister = (e) => {
    e.preventDefault();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.find(u => u.email === form.email);
    if (exists) {
      setError("User already exists");
      return;
    }

    users.push({ ...form, role });
    localStorage.setItem("users", JSON.stringify(users));

    setError("Registered successfully. Please login.");
    setIsLogin(true);
  };

  // LOGIN
  const handleLogin = (e) => {
    e.preventDefault();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      u =>
        u.email === form.email &&
        u.password === form.password &&
        u.role === role
    );

    if (!user) {
      setError("Invalid credentials");
      return;
    }

    setLoggedUser(user);
    setError("");
  };

  // DASHBOARD ROUTING
  if (loggedUser) {
    if (loggedUser.role === "student") {
      return (
        <StudentDashboard
          user={loggedUser}
          onLogout={() => setLoggedUser(null)}
        />
      );
    }

    if (loggedUser.role === "recruiter") {
      return (
        <RecruiterDashboard
          user={loggedUser}
          onLogout={() => setLoggedUser(null)}
        />
      );
    }

    if (loggedUser.role === "admin") {
      return (
        <AdminDashboard
          user={loggedUser}
          onLogout={() => setLoggedUser(null)}
        />
      );
    }
  }

  return (
    <div className="container">

      {/* LEFT PANEL */}
      <div className="left-panel">
        <h1>Campus Recruitment System</h1>
        <p>Connect students with top recruiters.</p>

        <div className="info-box">
          <h3>For Students</h3>
          <p>Build your profile and apply for jobs.</p>
        </div>

        <div className="info-box">
          <h3>For Recruiters</h3>
          <p>Find skilled candidates easily.</p>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="right-panel">
        <div className="login-container">
          <h2>{isLogin ? "Login" : "Register"}</h2>

          {/* ROLE BUTTONS */}
          <div className="role-buttons">
            <button
              className={role === "student" ? "active" : ""}
              onClick={() => setRole("student")}
            >
              Student
            </button>
            <button
              className={role === "recruiter" ? "active" : ""}
              onClick={() => setRole("recruiter")}
            >
              Recruiter
            </button>
            <button
              className={role === "admin" ? "active" : ""}
              onClick={() => setRole("admin")}
            >
              Admin
            </button>
          </div>

          {/* FORM */}
          <form onSubmit={isLogin ? handleLogin : handleRegister}>
            {!isLogin && (
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                onChange={handleChange}
                required
              />
            )}

            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />

            {isLogin && (
              <div className="forgot">
                <a href="#">Forgot Password?</a>
              </div>
            )}

            <button className="login-btn">
              {isLogin ? "Login" : "Register"}
            </button>
          </form>

          {/* ERROR */}
          <p className="error">{error}</p>

          {/* TOGGLE */}
          <div className="toggle-text">
            {isLogin ? (
              <p>
                Don't have an account?{" "}
                <span onClick={() => setIsLogin(false)}>Register</span>
              </p>
            ) : (
              <p>
                Already have an account?{" "}
                <span onClick={() => setIsLogin(true)}>Login</span>
              </p>
            )}
          </div>

        </div>
      </div>

    </div>
  );
}

export default App;

