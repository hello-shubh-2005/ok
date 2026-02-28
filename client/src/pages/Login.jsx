import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Github, Sparkles, Loader2 } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-hot-toast';
import useAuth from '../hooks/useAuth';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login: loginUser } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            return toast.error('Please fill in all fields');
        }

        setLoading(true);
        try {
            const result = await loginUser({ email, password });
            if (result.success) {
                toast.success('Welcome back to PlacementAI!');
                navigate('/dashboard');
            }
        } catch (error) {
            // Error already handled by useAuth
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-white dark:bg-dark-950 text-dark-900 dark:text-white transition-colors duration-300">
            {/* Left side: Form */}
            <div className="flex flex-col justify-center flex-1 px-8 py-12 lg:flex-none lg:px-24 xl:px-32">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="w-full max-w-sm mx-auto lg:w-96"
                >
                    <Link to="/" className="flex items-center gap-2 mb-10">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-emerald-600 flex items-center justify-center shadow-lg">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-2xl font-black font-display tracking-tight text-dark-900">
                            Placement<span className="text-emerald-500">AI</span>
                        </span>
                    </Link>

                    <h2 className="text-3xl font-black text-dark-900 dark:text-white font-display">Welcome Back</h2>
                    <p className="mt-2 text-sm text-dark-500 dark:text-dark-400 mb-8">
                        Continue your journey to your dream career.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="input-label" htmlFor="email">Email address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-300 group-focus-within:text-primary-500 transition-colors" size={20} />
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="name@company.com"
                                    className="input-field pl-12"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <label className="input-label mb-0" htmlFor="password">Password</label>
                                <Link to="/forgot-password" handle="forgot-password" className="text-xs font-bold text-primary-600 hover:text-primary-700">
                                    Forgot password?
                                </Link>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-300 group-focus-within:text-primary-500 transition-colors" size={20} />
                                <input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    className="input-field pl-12"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full gradient-btn py-4 flex items-center justify-center gap-2 group"
                        >
                            {loading ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <>
                                    Sign in
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-dark-100"></div>
                        </div>
                        <div className="relative flex justify-center text-sm uppercase">
                            <span className="px-4 text-dark-400 bg-white font-bold tracking-widest text-[10px]">Or continue with</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        <button className="flex items-center justify-center gap-3 w-full px-4 py-3 rounded-2xl border-2 border-dark-100 text-dark-700 font-bold text-sm hover:bg-dark-50 transition-all">
                            <Github size={20} />
                            GitHub
                        </button>
                    </div>

                    <p className="mt-10 text-center text-sm text-dark-500 dark:text-dark-400 font-medium">
                        New here?{' '}
                        <Link to="/register" className="text-primary-600 dark:text-primary-400 font-bold hover:text-primary-700">
                            Create an account
                        </Link>
                    </p>
                </motion.div>
            </div>

            {/* Right side: Visual */}
            <div className="relative flex-1 hidden bg-dark-50 lg:block overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-emerald-500/10"></div>
                <div className="absolute inset-0 flex items-center justify-center p-12">
                    <div className="relative w-full max-w-lg">
                        {/* Decorative circles */}
                        <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary-400/20 rounded-full blur-[100px] animate-pulse"></div>
                        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-emerald-400/20 rounded-full blur-[100px] animate-pulse animation-delay-700"></div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="glass-card p-10 border-white/20 relative z-10"
                        >
                            <div className="flex gap-2 mb-6">
                                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                                <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                            </div>

                            <h3 className="text-2xl font-black text-dark-900 dark:text-white font-display mb-4">"MockMate changed my placement season!"</h3>
                            <p className="text-dark-600 leading-relaxed mb-8">
                                The AI-driven insights helped me identify gap areas in my technical explanations that I never would have caught on my own.
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-dark-100 border-2 border-white shadow-sm flex items-center justify-center text-dark-400 font-bold">
                                    AN
                                </div>
                                <div>
                                    <p className="font-bold text-dark-900">Aniket Nayak</p>
                                    <p className="text-xs text-dark-400">Software Engineer @ TCS</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
