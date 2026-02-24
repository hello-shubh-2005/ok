import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useUIStore } from '../../stores/uiStore';
import {
  BarChart3,
  BookOpen,
  Briefcase,
  FileText,
  Gamepad2,
  Home,
  Zap,
  Users,
  Trophy,
  Target,
  Clock,
  HelpCircle,
  ChevronDown,
} from 'lucide-react';
import '../../styles/components/sidebar.css';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { sidebarOpen } = useUIStore();
  const [expandedMenu, setExpandedMenu] = useState(null);

  const menuItems = [
    {
      id: 'main',
      label: 'Main',
      items: [
        { icon: Home, label: 'Dashboard', path: '/dashboard' },
        { icon: BarChart3, label: 'Analytics', path: '/analytics' },
      ],
    },
    {
      id: 'learning',
      label: 'Learning',
      items: [
        { icon: Zap, label: 'Interviews', path: '/interviews' },
        { icon: Target, label: 'Aptitude', path: '/aptitude' },
        { icon: Users, label: 'Soft Skills', path: '/softskills' },
        { icon: Gamepad2, label: 'Games', path: '/games' },
        { icon: BookOpen, label: 'HR Coach', path: '/hrcoach' },
      ],
    },
    {
      id: 'tools',
      label: 'Tools',
      items: [
        { icon: FileText, label: 'Resume', path: '/resume' },
        { icon: Briefcase, label: 'Dream Company', path: '/dream-company' },
        { icon: Trophy, label: 'Placement Drives', path: '/placement-drives' },
        { icon: Clock, label: 'Time Machine', path: '/time-machine' },
      ],
    },
    {
      id: 'resources',
      label: 'Resources',
      items: [
        { icon: BookOpen, label: 'Learning Hub', path: '/resources' },
        { icon: HelpCircle, label: 'Help', path: '/help' },
      ],
    },
  ];

  const isActive = (path) => location.pathname === path;

  const toggleMenu = (menuId) => {
    setExpandedMenu(expandedMenu === menuId ? null : menuId);
  };

  return (
    <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-content">
        {menuItems.map((section) => (
          <div key={section.id} className="sidebar-section">
            <div className="sidebar-section-title">{section.label}</div>

            <ul className="sidebar-menu">
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.path}>
                    <button
                      className={`sidebar-item ${isActive(item.path) ? 'active' : ''}`}
                      onClick={() => navigate(item.path)}
                      title={item.label}
                    >
                      <Icon size={20} className="sidebar-item-icon" />
                      <span className="sidebar-item-label">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        <div className="sidebar-promo">
          <h4>Upgrade to Pro</h4>
          <p>Unlock unlimited interviews and features</p>
          <button className="upgrade-btn">Upgrade Now</button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;