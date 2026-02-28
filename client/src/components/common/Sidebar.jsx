import { NavLink, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, MessageSquare, Brain, FileText, Target,
  Building2, Timer, BarChart3, Users, Gamepad2, BookOpen,
  Award, Cpu, ChevronLeft, ChevronRight, Sparkles
} from 'lucide-react';
import { useState } from 'react';

const menuItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/interviews', label: 'Mock Interviews', icon: MessageSquare },
  { path: '/hrcoach', label: 'HR Interview Coach', icon: Users },
  { path: '/aptitude', label: 'Aptitude Arena', icon: Brain },
  { path: '/practice', label: 'Technical Practice', icon: Cpu },
  { path: '/resume', label: 'Resume Builder', icon: FileText },
  { path: '/dream-company', label: 'Dream Company', icon: Building2 },
  { path: '/placement-drives', label: 'Placement Drives', icon: Target },
  { path: '/time-machine', label: 'Time Machine', icon: Timer },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/softskills', label: 'Soft Skills', icon: Award },
  { path: '/games', label: 'Learning Games', icon: Gamepad2 },
  { path: '/resources', label: 'Resources', icon: BookOpen },
];

const Sidebar = () => {
  const { isAuthenticated } = useAuthStore();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  if (!isAuthenticated) return null;

  // Don't show sidebar on landing/auth pages
  const hideSidebarPaths = ['/', '/login', '/register'];
  if (hideSidebarPaths.includes(location.pathname)) return null;

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="hidden lg:flex flex-col h-[calc(100vh-64px)] sticky top-16 bg-white dark:bg-[#000c14] border-r border-gray-100 dark:border-white/10 overflow-hidden z-40 transition-colors duration-500"
    >
      {/* Collapse Toggle */}
      <div className="flex justify-end p-2">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 text-gray-400 hover:text-gray-600 transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 pb-4 space-y-0.5">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative ${isActive
                ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-700 dark:hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-indicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-primary-500"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-primary-500' : 'text-dark-400 group-hover:text-dark-600'}`} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-sm whitespace-nowrap overflow-hidden"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* AI Boost Card */}
      {!collapsed && (
        <div className="p-3">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-primary-500 to-emerald-600 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5" />
              <span className="font-semibold text-sm">AI Boost</span>
            </div>
            <p className="text-xs text-primary-100 leading-relaxed">
              Use AI chatbot to get personalized tips and instant help.
            </p>
          </div>
        </div>
      )}
    </motion.aside>
  );
};

export default Sidebar;