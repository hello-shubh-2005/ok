import { motion } from 'framer-motion';
import { UserPlus, Brain, MessageCircle, Trophy } from 'lucide-react';

const steps = [
    {
        title: 'Create Profile',
        desc: 'Set up your professional portfolio and sync your career goals with our AI engine.',
        icon: UserPlus,
        color: 'emerald'
    },
    {
        title: 'Practice & Prepare',
        desc: 'Access massive question banks and engage in unlimited mock sessions.',
        icon: Brain,
        color: 'blue'
    },
    {
        title: 'Get AI Feedback',
        desc: 'Receive deep behavioral and technical analysis on every session you complete.',
        icon: MessageCircle,
        color: 'purple'
    },
    {
        title: 'Land Your Dream Job',
        desc: 'Bridge skill gaps using data-driven insights and conquer your interviews.',
        icon: Trophy,
        color: 'amber'
    }
];

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="py-24 bg-[#effff4] dark:bg-[#000c14]/50 transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="badge-primary mb-4">Workflow</h2>
                    <h2 className="text-4xl md:text-5xl font-black font-display text-gray-900 dark:text-white mb-6 tracking-tight">
                        How <span className="text-emerald-500">PlacementAI</span> Works
                    </h2>
                </div>

                <div className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden lg:block absolute top-[2.75rem] left-[10%] right-[10%] h-1 bg-gradient-to-r from-emerald-500/20 via-blue-500/20 to-amber-500/20 rounded-full" />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
                        {steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="text-center group"
                            >
                                <div className="relative mb-8 flex justify-center">
                                    <span className="absolute -top-4 -right-2 text-6xl font-black text-gray-100 dark:text-white/5 select-none transition-colors group-hover:text-emerald-500/20">
                                        0{i + 1}
                                    </span>
                                    <div className={`w-20 h-20 rounded-3xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 shadow-xl flex items-center justify-center text-emerald-500 relative z-10 group-hover:scale-110 group-hover:-rotate-3 transition-transform`}>
                                        <step.icon size={36} />
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                                    {step.title}
                                </h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed px-4">
                                    {step.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
