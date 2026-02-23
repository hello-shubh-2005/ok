import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../assets/styles/Home.css';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-container">
      <nav className="navbar">
        <h1>Interview.AI</h1>
        <div className="nav-links">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="btn btn-primary">
                Dashboard
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>

      <section className="hero">
        <h2>Master Interview Skills with AI</h2>
        <p>Practice mock interviews, solve aptitude questions, and build your resume.</p>
        {!isAuthenticated && (
          <div className="hero-buttons">
            <Link to="/register" className="btn btn-large">
              Get Started
            </Link>
            <Link to="/login" className="btn btn-secondary-large">
              Sign In
            </Link>
          </div>
        )}
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>🎤 Mock Interviews</h3>
          <p>Practice with AI-powered mock interviews</p>
        </div>
        <div className="feature-card">
          <h3>📝 Practice Questions</h3>
          <p>Solve technical and aptitude questions</p>
        </div>
        <div className="feature-card">
          <h3>📄 Resume Builder</h3>
          <p>Create and manage your resume</p>
        </div>
        <div className="feature-card">
          <h3>📊 Analytics</h3>
          <p>Track your progress and improvements</p>
        </div>
      </section>
    </div>
  );
};

export default Home;