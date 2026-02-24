import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import { useUIStore } from '../../stores/uiStore';
import useAuth from '../../hooks/useAuth';
import Button from '../ui/Button';
import { Menu, X, Sun, Moon, Bell, User, LogOut, Settings, ChevronDown } from 'lucide-react';
import '../../styles/components/navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useAuthStore();
  const { logout } = useAuth();
  const { toggleSidebar, toggleTheme, theme, sidebarOpen } = useUIStore();
  const [showDropdown, setShowDropdown] = useState(false);

  const isAuthPage = ['/login', '/register'].includes(location.pathname);

  if (isAuthPage) {
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Left Section */}
        <div className="navbar-left">
          {isAuthenticated && (
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleSidebar}
              icon={sidebarOpen ? X : Menu}
              className="sidebar-toggle"
              title={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
            />
          )}

          <div className="navbar-logo" onClick={() => navigate('/dashboard')}>
            <span className="logo-icon">📚</span>
            <h2>Interview.AI</h2>
          </div>
        </div>

        {/* Center Search (Optional) */}
        {isAuthenticated && (
          <div className="navbar-search">
            <input
              type="text"
              placeholder="Search interviews, aptitude..."
              className="search-input"
            />
          </div>
        )}

        {/* Right Section */}
        <div className="navbar-right">
          {isAuthenticated ? (
            <>
              {/* Notifications */}
              <Button
                variant="ghost"
                size="sm"
                icon={Bell}
                className="notification-btn"
                title="Notifications"
              >
                <span className="notification-badge">2</span>
              </Button>

              {/* Theme Toggle */}
              <Button
                variant="ghost"
                size="sm"
                icon={theme === 'light' ? Moon : Sun}
                onClick={toggleTheme}
                title={theme === 'light' ? 'Dark mode' : 'Light mode'}
              />

              {/* User Dropdown */}
              <div className="navbar-user">
                <button
                  className="user-button"
                  onClick={() => setShowDropdown(!showDropdown)}
                >
                  <img
                    src={user?.avatar || 'https://via.placeholder.com/32'}
                    alt={user?.name}
                    className="user-avatar"
                  />
                  <span className="user-name">{user?.name?.split(' ')[0]}</span>
                  <ChevronDown size={16} />
                </button>

                {showDropdown && (
                  <div className="user-dropdown">
                    <div className="dropdown-header">
                      <img
                        src={user?.avatar || 'https://via.placeholder.com/40'}
                        alt={user?.name}
                        className="dropdown-avatar"
                      />
                      <div className="dropdown-user-info">
                        <p className="dropdown-name">{user?.name}</p>
                        <p className="dropdown-email">{user?.email}</p>
                      </div>
                    </div>

                    <div className="dropdown-divider"></div>

                    <div className="dropdown-menu">
                      <button
                        className="dropdown-item"
                        onClick={() => {
                          navigate('/profile');
                          setShowDropdown(false);
                        }}
                      >
                        <User size={16} />
                        <span>Profile</span>
                      </button>
                      <button
                        className="dropdown-item"
                        onClick={() => {
                          navigate('/settings');
                          setShowDropdown(false);
                        }}
                      >
                        <Settings size={16} />
                        <span>Settings</span>
                      </button>
                    </div>

                    <div className="dropdown-divider"></div>

                    <button className="dropdown-item logout" onClick={handleLogout}>
                      <LogOut size={16} />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/login')}
              >
                Sign In
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => navigate('/register')}
              >
                Sign Up
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;