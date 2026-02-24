import { useState } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Bell, Lock, Eye, Moon, LogOut, Delete } from 'lucide-react';
import '../styles/pages/settings.css';

const Settings = () => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    darkMode: false,
    privateProfile: false,
  });

  const handleToggle = (key) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  return (
    <div className="settings-container">
      <h1>Settings</h1>

      {/* Notification Settings */}
      <Card padding="lg" className="settings-card">
        <div className="settings-header">
          <h2>
            <Bell size={24} />
            Notifications
          </h2>
        </div>

        <div className="setting-item">
          <div className="setting-info">
            <h3>Email Notifications</h3>
            <p>Receive email updates about your interview performance</p>
          </div>
          <label className="toggle">
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={() => handleToggle('emailNotifications')}
            />
            <span className="toggle-switch"></span>
          </label>
        </div>

        <div className="setting-item">
          <div className="setting-info">
            <h3>Push Notifications</h3>
            <p>Get push notifications for important updates</p>
          </div>
          <label className="toggle">
            <input
              type="checkbox"
              checked={settings.pushNotifications}
              onChange={() => handleToggle('pushNotifications')}
            />
            <span className="toggle-switch"></span>
          </label>
        </div>
      </Card>

      {/* Appearance Settings */}
      <Card padding="lg" className="settings-card">
        <div className="settings-header">
          <h2>
            <Eye size={24} />
            Appearance
          </h2>
        </div>

        <div className="setting-item">
          <div className="setting-info">
            <h3>Dark Mode</h3>
            <p>Toggle dark mode for comfortable viewing</p>
          </div>
          <label className="toggle">
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={() => handleToggle('darkMode')}
            />
            <span className="toggle-switch"></span>
          </label>
        </div>
      </Card>

      {/* Privacy Settings */}
      <Card padding="lg" className="settings-card">
        <div className="settings-header">
          <h2>
            <Lock size={24} />
            Privacy & Security
          </h2>
        </div>

        <div className="setting-item">
          <div className="setting-info">
            <h3>Private Profile</h3>
            <p>Hide your profile from other users</p>
          </div>
          <label className="toggle">
            <input
              type="checkbox"
              checked={settings.privateProfile}
              onChange={() => handleToggle('privateProfile')}
            />
            <span className="toggle-switch"></span>
          </label>
        </div>

        <Button variant="outline" fullWidth className="mt-2">
          Change Password
        </Button>
      </Card>

      {/* Account Actions */}
      <Card padding="lg" className="settings-card danger">
        <div className="settings-header">
          <h2>Account</h2>
        </div>

        <Button
          variant="outline"
          icon={LogOut}
          fullWidth
          className="mb-2"
        >
          Logout
        </Button>

        <Button
          variant="danger"
          icon={Delete}
          fullWidth
        >
          Delete Account
        </Button>
      </Card>
    </div>
  );
};

export default Settings;