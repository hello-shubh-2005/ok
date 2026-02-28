import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Play, BarChart3, Target, FileText, CheckCircle2 } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#f0fdf4] dark:bg-[#000c14] transition-colors duration-500">
            {/* Background Decorative Elements */}
            <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-emerald-500/10 dark:bg-emerald-500/20 rounded-full blur-[120px] animate-pulse-slow" />
            <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-[100px]" />

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10 w-full">
                {/* Left Side Content */}
                <div className="flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-8 w-fit"
                    >
                        <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
                            Trusted by 10,000+ Students Across India
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-6xl md:text-8xl font-black font-display text-dark-900 dark:text-white mb-6 leading-[0.95] tracking-tight transition-colors duration-500"
                    >
                        AI Powered <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-green-600 dark:from-emerald-400 dark:to-green-400">
                            Placement
                        </span> Prep
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl text-dark-500 dark:text-gray-400 mb-10 leading-relaxed max-w-xl transition-colors duration-500"
                    >
                        Transform your career future with data-driven insights, AI guidance, and comprehensive interview strategies tailored to your dream goals.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center gap-4"
                    >
                        <Link to="/register" className="gradient-btn w-full sm:w-auto h-14 px-8 flex items-center justify-center gap-3 group">
                            Start Practicing Free
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <a href="#how-it-works" className="outline-btn w-full sm:w-auto h-14 px-8 border-emerald-500 dark:border-white/20 text-emerald-600 dark:text-white hover:bg-emerald-50 dark:hover:bg-white/5 flex items-center justify-center gap-3 text-center transition-all duration-500">
                            <Play className="w-5 h-5" />
                            See How It Works
                        </a>
                    </motion.div>
                </div>

                {/* Right Side Card Preview */}
                <div className="relative flex items-center justify-center lg:justify-end">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="relative w-full max-w-lg aspect-[4/5] animate-float"
                    >
                        {/* SaaS Dashboard Preview Card */}
                        <div className="w-full h-full p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[3rem] shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-3xl" />

                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                                        <Target size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold">Prep Status</h3>
                                        <p className="text-gray-400 text-xs tracking-widest uppercase font-black">Dream Ready</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-3xl font-black text-emerald-400">87%</p>
                                </div>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 gap-4 mb-8">
                                {[
                                    { label: 'Interview Score', value: 87, icon: BarChart3, color: 'emerald' },
                                    { label: 'Resume Score', value: 92, icon: FileText, color: 'blue' },
                                    { label: 'Aptitude Accuracy', value: 84, icon: CheckCircle2, color: 'purple' }
                                ].map((stat, i) => (
                                    <div key={i} className="p-4 rounded-3xl bg-white/5 border border-white/10">
                                        <div className="flex justify-between items-center mb-2">
                                            <div className="flex items-center gap-2">
                                                <stat.icon size={16} className="text-gray-400" />
                                                <span className="text-sm font-bold text-gray-300">{stat.label}</span>
                                            </div>
                                            <span className="text-sm font-black text-white">{stat.value}%</span>
                                        </div>
                                        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${stat.value}%` }}
                                                transition={{ duration: 1, delay: 0.8 + (i * 0.2) }}
                                                className="h-full bg-emerald-500"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Mini Charts Placeholder */}
                            <div className="p-6 rounded-3xl bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-center">
                                <div className="flex items-end gap-2 h-20">
                                    {[40, 70, 45, 90, 65, 80, 50, 85].map((h, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ height: 0 }}
                                            animate={{ height: `${h}%` }}
                                            transition={{ duration: 1, delay: 1 + (i * 0.1) }}
                                            className="w-4 bg-emerald-500/40 rounded-t-sm"
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Floating Badges */}
                        <motion.div
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 1.2 }}
                            className="absolute -right-6 top-1/4 p-4 rounded-2xl bg-white shadow-xl dark:bg-emerald-500 dark:text-white"
                        >
                            <p className="text-xs font-black uppercase tracking-tighter">New Badge Unlocked!</p>
                            <p className="text-xl font-black">Elite Coder 🚀</p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
