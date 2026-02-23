import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../assets/styles/Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-top">
          <h1>Welcome, {user?.name}!</h1>
          <button onClick={logout} className="btn btn-secondary">
            Logout
          </button>
        </div>
        <p>Ready to ace your interviews?</p>
      </header>

      <section className="quick-actions">
        <Link to="/interview" className="action-card">
          <h3>🎤 Start Mock Interview</h3>
          <p>Practice with AI-powered mock interviews</p>
        </Link>
        <Link to="/practice" className="action-card">
          <h3>📝 Practice Questions</h3>
          <p>Solve technical and aptitude questions</p>
        </Link>
        <Link to="/resume" className="action-card">
          <h3>📄 Build Resume</h3>
          <p>Create and manage your resume</p>
        </Link>
        <Link to="/analytics" className="action-card">
          <h3>📊 View Analytics</h3>
          <p>Track your progress</p>
        </Link>
      </section>

      <section className="stats">
        <div className="stat-card">
          <h4>Interviews Completed</h4>
          <p className="stat-value">{user?.interviewsCompleted || 0}</p>
        </div>
        <div className="stat-card">
          <h4>Average Score</h4>
          <p className="stat-value">{user?.totalScore || 0}%</p>
        </div>
        <div className="stat-card">
          <h4>Total Practice</h4>
          <p className="stat-value">0 hours</p>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;