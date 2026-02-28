import { motion } from 'framer-motion';
import {
    Plus, Search, Bell, Settings,
    ChevronRight, Calendar, TrendingUp,
    Brain, FileText, Target, Activity
} from 'lucide-react';

const DashboardPreview = () => {
    return (
        <section className="py-24 bg-white dark:bg-[#000c14] transition-colors relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px]" />

            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black font-display text-gray-900 dark:text-white mb-6">
                        Everything at a <span className="gradient-text">Glance</span>
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                        Our clean, professional SaaS dashboard gives you total control over your placement journey.
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative max-w-6xl mx-auto"
                >
                    {/* Main Dashboard UI Mockup */}
                    <div className="bg-[#F8FAFC] dark:bg-white/5 rounded-[2.5rem] border border-gray-200 dark:border-white/10 shadow-2xl overflow-hidden glass-card dark:backdrop-blur-none">
                        {/* Nav Bar */}
                        <div className="h-16 border-b border-gray-200 dark:border-white/10 flex items-center justify-between px-8 bg-white dark:bg-transparent">
                            <div className="flex gap-4">
                                <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white"><Activity size={18} /></div>
                                <div className="flex items-center gap-1 bg-gray-100 dark:bg-white/5 px-3 rounded-lg"><Search size={14} className="text-gray-400" /><span className="text-xs text-gray-400">Search platform...</span></div>
                            </div>
                            <div className="flex items-center gap-4 text-gray-400">
                                <Bell size={18} />
                                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-xs">JD</div>
                            </div>
                        </div>

                        <div className="flex flex-col lg:flex-row h-[500px]">
                            {/* Sidebar */}
                            <div className="hidden lg:block w-60 border-r border-gray-200 dark:border-white/10 p-6 space-y-4">
                                {[Brain, FileText, Target, TrendingUp, Settings].map((Icon, i) => (
                                    <div key={i} className={`flex items-center gap-3 p-3 rounded-xl ${i === 0 ? 'bg-emerald-500 text-white shadow-lg' : 'text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5'}`}>
                                        <Icon size={18} />
                                        <div className={`h-2 rounded-full ${i === 0 ? 'bg-white w-16' : 'bg-gray-200 dark:bg-white/10 w-20'}`}></div>
                                    </div>
                                ))}
                            </div>

                            {/* Content Area */}
                            <div className="flex-1 p-8 overflow-y-auto">
                                <div className="flex justify-between items-end mb-8">
                                    <div>
                                        <h3 className="text-2xl font-black text-gray-900 dark:text-white">Prep Dashboard</h3>
                                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Status: High Placement Probablity</p>
                                    </div>
                                    <button className="h-10 px-4 bg-emerald-500 text-white rounded-lg text-xs font-bold flex items-center gap-2"><Plus size={14} /> New Session</button>
                                </div>

                                {/* Top Stats Cards */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                                    {[
                                        { label: 'Interviews Done', val: '24', icon: Activity, color: 'emerald' },
                                        { label: 'Avg Score', val: '82%', icon: TrendingUp, color: 'blue' },
                                        { label: 'Skills Mastered', val: '12', icon: Brain, color: 'purple' }
                                    ].map((s, i) => (
                                        <div key={i} className="p-6 rounded-3xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10">
                                            <div className={`w-8 h-8 rounded-lg bg-${s.color}-500/10 text-${s.color}-500 mb-4 flex items-center justify-center`}><s.icon size={18} /></div>
                                            <p className="text-3xl font-black text-gray-900 dark:text-white">{s.val}</p>
                                            <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-tighter">{s.label}</p>
                                        </div>
                                    ))}
                                </div>

                                {/* Upcoming Tasks */}
                                <div className="p-8 rounded-[2.5rem] bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10">
                                    <div className="flex justify-between items-center mb-6">
                                        <h4 className="font-bold text-gray-900 dark:text-white flex items-center gap-2"><Calendar size={18} className="text-emerald-500" /> Upcoming Tasks</h4>
                                        <span className="text-[10px] font-black text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-full uppercase tracking-tighter">View All</span>
                                    </div>
                                    <div className="space-y-4">
                                        {[
                                            { title: 'Google Technical Mock', time: 'Today, 4:00 PM', urgency: 'High' },
                                            { title: 'Resume Finalization', time: 'Tomorrow, 10:00 AM', urgency: 'Medium' }
                                        ].map((t, i) => (
                                            <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-white/5 dark:border dark:border-white/5 hover:translate-x-1 transition-transform group cursor-pointer">
                                                <div className="flex gap-4 items-center">
                                                    <div className={`w-1.5 h-8 rounded-full ${t.urgency === 'High' ? 'bg-red-500' : 'bg-emerald-500'}`}></div>
                                                    <div>
                                                        <p className="text-sm font-bold text-gray-900 dark:text-white">{t.title}</p>
                                                        <p className="text-[11px] text-gray-400 font-medium">{t.time}</p>
                                                    </div>
                                                </div>
                                                <ChevronRight size={16} className="text-gray-300 group-hover:text-emerald-500 transition-colors" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Floating UI Elements for depth */}
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="absolute -right-8 top-1/2 p-6 rounded-3xl bg-white dark:bg-[#000c14] shadow-2xl border border-gray-200 dark:border-white/10 z-20 hidden xl:block"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white shadow-glow"><TrendingUp size={20} /></div>
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-none">Efficiency</p>
                                <p className="text-2xl font-black text-gray-900 dark:text-white">+32%</p>
                            </div>
                        </div>
                        <div className="w-32 h-1 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                            <div className="w-3/4 h-full bg-emerald-500"></div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default DashboardPreview;
