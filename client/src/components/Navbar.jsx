import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, Sparkles, LogOut, User as UserIcon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuthStore } from '../stores/authStore';
import useAuth from '../hooks/useAuth';

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const { isAuthenticated, user } = useAuthStore();
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [profileDropdown, setProfileDropdown] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Features', href: '#features' },
        { name: 'How It Works', href: '#how-it-works' },
        { name: 'Testimonials', href: '#testimonials' },
        { name: 'FAQ', href: '#faq' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
            ? 'bg-white/80 dark:bg-[#000c14]/80 backdrop-blur-md shadow-lg border-b border-gray-200 dark:border-white/10'
            : 'bg-transparent'
            }`}>
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-2xl font-black font-display tracking-tight dark:text-white">
                        Placement<span className="text-emerald-500">AI</span>
                    </span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover:w-full" />
                        </a>
                    ))}
                    <Link
                        to="/dashboard"
                        className="text-sm font-bold text-gray-900 dark:text-white hover:text-emerald-500 transition-colors"
                    >
                        Dashboard
                    </Link>
                </div>

                {/* Actions */}
                <div className="hidden lg:flex items-center gap-4">
                    <button
                        onClick={toggleTheme}
                        className="p-2.5 rounded-xl bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-emerald-500/20 transition-all"
                    >
                        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                    </button>

                    {isAuthenticated ? (
                        <div className="relative">
                            <button
                                onClick={() => setProfileDropdown(!profileDropdown)}
                                className="flex items-center gap-3 p-1.5 pr-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-all"
                            >
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center text-white font-bold shadow-lg">
                                    {user?.name?.[0]?.toUpperCase()}
                                </div>
                                <div className="text-left hidden xl:block">
                                    <p className="text-sm font-bold text-gray-900 dark:text-white leading-none mb-1">{user?.name}</p>
                                    <p className="text-[10px] font-black uppercase text-emerald-500 tracking-widest">Premium Member</p>
                                </div>
                            </button>

                            <AnimatePresence>
                                {profileDropdown && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute right-0 mt-4 w-64 bg-white dark:bg-[#001524] rounded-2xl shadow-2xl border border-gray-100 dark:border-white/10 py-2 z-50 overflow-hidden"
                                    >
                                        <div className="px-4 py-3 border-b border-gray-100 dark:border-white/5 mb-2">
                                            <p className="text-sm font-bold dark:text-white">{user?.name}</p>
                                            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                                        </div>
                                        <Link to="/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-gray-600 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 hover:text-emerald-600 transition-colors">
                                            <UserIcon size={18} /> Profile
                                        </Link>
                                        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                                            <LogOut size={18} /> Sign Out
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className="text-sm font-bold text-gray-600 dark:text-gray-300 hover:text-emerald-500 transition-colors">
                                Sign In
                            </Link>
                            <Link to="/register" className="gradient-btn !py-2.5 !px-6 text-sm">
                                Get Started
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button
                    className="lg:hidden p-2 text-gray-600 dark:text-gray-300"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white dark:bg-[#000c14] border-b border-gray-200 dark:border-white/10 overflow-hidden"
                    >
                        <div className="px-6 py-8 space-y-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="block text-lg font-bold text-gray-900 dark:text-white"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <hr className="border-gray-100 dark:border-white/5" />
                            <div className="flex flex-col gap-4">
                                {isAuthenticated ? (
                                    <>
                                        <Link
                                            to="/dashboard"
                                            className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-white/5"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            <span className="font-bold dark:text-white">Dashboard</span>
                                        </Link>
                                        <Link
                                            to="/profile"
                                            className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-white/5"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            <span className="font-bold dark:text-white">Profile</span>
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="flex items-center justify-between p-4 rounded-xl bg-red-50 dark:bg-red-500/10 text-red-600"
                                        >
                                            <span className="font-bold">Sign Out</span>
                                            <LogOut size={20} />
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            to="/login"
                                            className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-white/5"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            <span className="font-bold dark:text-white">Sign In</span>
                                        </Link>
                                        <Link
                                            to="/register"
                                            className="gradient-btn w-full text-center"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            Get Started
                                        </Link>
                                    </>
                                )}
                                <button
                                    onClick={() => toggleTheme()}
                                    className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-white/5"
                                >
                                    <span className="font-bold dark:text-white">Theme</span>
                                    {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
