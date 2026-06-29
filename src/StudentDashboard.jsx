
import React from "react";
import "./Dashboard.css";

function StudentDashboard({ user, onLogout }) {
  return (
    <div className="dashboard">
      
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">🎓 CampusJob</h2>
        <ul>
          <li className="active">Dashboard</li>
          <li>My Profile</li>
          <li>Jobs</li>
          <li>My Applications</li>
        </ul>

        <button className="logout" onClick={onLogout}>Logout</button>
      </div>

      {/* Main Content */}
      <div className="main">
        <div className="topbar">
          <h2>Student Portal</h2>
          <div className="user">
            {user.name}
          </div>
        </div>

        {/* Cards */}
        <div className="cards">
          <div className="card">Available Jobs<br/><b>45</b></div>
          <div className="card">Applied<br/><b>12</b></div>
          <div className="card">Shortlisted<br/><b>3</b></div>
          <div className="card">Rejected<br/><b>2</b></div>
        </div>

        {/* Jobs */}
        <h3>Recommended Jobs</h3>

        <div className="job-card">
          <h4>Frontend Developer</h4>
          <p>TechCorp • Remote</p>
          <button>Apply Now</button>
        </div>

        <div className="job-card">
          <h4>UX Designer</h4>
          <p>InnovateSystems • New York</p>
          <button>Apply Now</button>
        </div>

      </div>
    </div>
  );
}

export default StudentDashboard;

