
import React from "react";
import "./Dashboard.css";

function RecruiterDashboard({ user, onLogout }) {
  return (
    <div className="dashboard">

      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">🎓 CampusJob</h2>

        <ul>
          <li className="active">Dashboard</li>
          <li>Post Job</li>
          <li>Applications</li>
          <li>Shortlisted</li>
          <li>Company Profile</li>
        </ul>

        <button className="logout" onClick={onLogout}>Logout</button>
      </div>

      {/* Main */}
      <div className="main">

        {/* Topbar */}
        <div className="topbar">
          <h2>Recruiter Portal</h2>
          <div className="user">{user.name}</div>
        </div>

        {/* Cards */}
        <div className="cards">
          <div className="card">Active Jobs<br/><b>8</b></div>
          <div className="card">Total Applications<br/><b>156</b></div>
          <div className="card">Shortlisted<br/><b>24</b></div>
          <div className="card">Rejected<br/><b>45</b></div>
        </div>

        {/* Jobs */}
        <h3>Your Active Job Postings</h3>

        <div className="job-card">
          <h4>Frontend Developer</h4>
          <p>TechCorp • Remote</p>
          <button>View Applicants</button>
        </div>

        <div className="job-card">
          <h4>UX Designer</h4>
          <p>InnovateSystems • New York</p>
          <button>View Applicants</button>
        </div>

        {/* Applicants */}
        <h3>Recent Applicants</h3>

        <div className="job-card">
          <p>John Doe - Frontend Dev</p>
        </div>

        <div className="job-card">
          <p>Jane Smith - UX Designer</p>
        </div>

      </div>
    </div>
  );
}

export default RecruiterDashboard;

