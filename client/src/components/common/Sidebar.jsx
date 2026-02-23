import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Video,
  BookOpen,
  FileText,
  BarChart3,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import { clsx } from 'clsx';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Video, label: 'Interviews', path: '/interviews' },
    { icon: BookOpen, label: 'Practice', path: '/practice' },
    { icon: FileText, label: 'Resume Builder', path: '/resume' },
    { icon: BarChart3, label: 'Analytics', path: '/analytics' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden bg-blue-600 text-white p-2 rounded-lg"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <aside
        className={clsx(
          'bg-dark text-white transition-all duration-300 fixed md:relative z-40 h-screen',
          isOpen ? 'w-64' : 'w-0 md:w-64'
        )}
      >
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Interview.AI
          </h1>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={clsx(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200',
                isActive(item.path)
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800'
              )}
            >
              <item.icon size={20} />
              <span className="font-semibold">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-4 text-center">
            <p className="text-sm font-semibold mb-2">Ready to Practice?</p>
            <button className="w-full bg-white text-blue-600 font-bold py-2 rounded-lg hover:bg-gray-100 transition">
              Start Now
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;