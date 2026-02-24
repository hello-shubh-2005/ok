import { useNavigate } from 'react-router-dom';
import { Bell, Settings, User, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import '../../styles/dashboard-header.css';

const DashboardHeader = ({ user, stats }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="dashboard-header">
      <div className="header-container">
        {/* Left Section - Logo & Title */}
        <div className="header-left">
          <div className="logo-section">
            <div className="logo-icon">
              <span>📚</span>
            </div>
            <div className="logo-text">
              <h1>Interview.AI</h1>
              <p>Interview Preparation Platform</p>
            </div>
          </div>
        </div>

        {/* Center Section - Stats */}
        <div className="header-center">
          <div className="quick-stat">
            <span className="stat-label">Interviews</span>
            <span className="stat-value">{stats?.totalInterviews || 0}</span>
          </div>
          <div className="quick-stat">
            <span className="stat-label">Avg Score</span>
            <span className="stat-value">{stats?.averageInterviewScore || 0}%</span>
          </div>
          <div className="quick-stat">
            <span className="stat-label">Resumes</span>
            <span className="stat-value">{stats?.totalResumes || 0}</span>
          </div>
        </div>

        {/* Right Section - User Actions */}
        <div className="header-right">
          <button className="header-icon-btn notification-btn" title="Notifications">
            <Bell size={20} />
            <span className="notification-badge">2</span>
          </button>

          <div className="header-divider"></div>

          <div className="user-menu">
            <button
              className="user-profile-btn"
              onClick={() => navigate('/profile')}
            >
              <img
                src={user?.avatar || 'https://via.placeholder.com/32'}
                alt={user?.name}
                className="user-avatar"
              />
              <div className="user-info">
                <p className="user-name">{user?.name?.split(' ')[0]}</p>
                <p className="user-status">Active</p>
              </div>
            </button>

            <div className="dropdown-menu">
              <button className="dropdown-item" onClick={() => navigate('/profile')}>
                <User size={16} />
                <span>Profile</span>
              </button>
              <button className="dropdown-item" onClick={() => navigate('/settings')}>
                <Settings size={16} />
                <span>Settings</span>
              </button>
              <div className="dropdown-divider"></div>
              <button className="dropdown-item logout" onClick={handleLogout}>
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="header-progress">
        <div
          className="progress-fill"
          style={{ width: `${user?.profileCompletion || 0}%` }}
        ></div>
      </div>
      <p className="progress-text">
        Profile {user?.profileCompletion || 0}% complete
      </p>
    </header>
  );
};

export default DashboardHeader;