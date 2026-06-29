
import React from "react";
import "./Dashboard.css";

function AdminDashboard({ user, onLogout }) {
  return (
    <div className="dashboard">

      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">🎓 CampusJob</h2>

        <ul>
          <li className="active">Dashboard</li>
          <li>Manage Students</li>
          <li>Manage Recruiters</li>
          <li>Job Postings</li>
          <li>Notifications</li>
        </ul>

        <button className="logout" onClick={onLogout}>Logout</button>
      </div>

      {/* Main */}
      <div className="main">

        {/* Topbar */}
        <div className="topbar">
          <h2>Admin Portal</h2>
          <div className="user">{user.name}</div>
        </div>

        {/* Cards */}
        <div className="cards">
          <div className="card">Total Students<br/><b>1240</b></div>
          <div className="card">Recruiters<br/><b>45</b></div>
          <div className="card">Total Jobs<br/><b>128</b></div>
          <div className="card">Placements<br/><b>342</b></div>
        </div>

        {/* Table */}
        <h3>Recent Recruiter Registrations</h3>

        <table className="table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Email</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>TechCorp</td>
              <td>tech@corp.com</td>
              <td>2024-01-01</td>
              <td>Pending</td>
              <td><button>Approve</button></td>
            </tr>

            <tr>
              <td>Innovate</td>
              <td>hr@innovate.com</td>
              <td>2024-01-02</td>
              <td>Approved</td>
              <td><button>View</button></td>
            </tr>

            <tr>
              <td>StartUp Inc</td>
              <td>info@startup.com</td>
              <td>2024-01-03</td>
              <td>Pending</td>
              <td><button>Approve</button></td>
            </tr>
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default AdminDashboard;

