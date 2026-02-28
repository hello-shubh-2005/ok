import { motion } from 'framer-motion';
import {
    MessageSquare, FileText, Cpu, Users,
    Building2, Gamepad2, Timer, Target
} from 'lucide-react';

const features = [
    {
        icon: MessageSquare,
        title: 'AI Mock Interviews',
        desc: 'Simulate real interview scenarios with AI-driven questions and instant behavioral feedback.',
        color: 'from-emerald-400 to-green-600'
    },
    {
        icon: FileText,
        title: 'Smart Resume Builder',
        desc: 'ATS-optimized resume creation with real-time score auditing and keyword suggestions.',
        color: 'from-blue-400 to-indigo-600'
    },
    {
        icon: Cpu,
        title: 'Technical Practice',
        desc: 'Master DSA, system design, and coding challenges with integrated AI hints.',
        color: 'from-purple-400 to-pink-600'
    },
    {
        icon: Users,
        title: 'HR Interview Coach',
        desc: 'Perfect your behavioral responses and body language with automated training.',
        color: 'from-orange-400 to-red-600'
    },
    {
        icon: Building2,
        title: 'Dream Company Prep',
        desc: 'Access company-specific patterns, selection rounds, and custom preparation guides.',
        color: 'from-cyan-400 to-blue-600'
    },
    {
        icon: Gamepad2,
        title: 'Learning Games',
        desc: 'Gamified cognitive training to build logic, reasoning, and problem-solving skills.',
        color: 'from-amber-400 to-orange-600'
    },
    {
        icon: Timer,
        title: 'Time Machine Analytics',
        desc: 'Predict your placement success probability and bridge skill gaps with AI roadmaps.',
        color: 'from-rose-400 to-red-600'
    },
    {
        icon: Target,
        title: 'Placement Tracker',
        desc: 'Monitor company drives, deadlines, and eligibility criteria in a unified dashboard.',
        color: 'from-teal-400 to-emerald-600'
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
};

const Features = () => {
    return (
        <section id="features" className="py-24 bg-white dark:bg-[#000c14] transition-colors overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="badge-primary mb-4"
                    >
                        Capabilities
                    </motion.h2>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black font-display text-gray-900 dark:text-white mb-6 tracking-tight"
                    >
                        Everything You Need to <br />
                        <span className="gradient-text">Master Placements</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-gray-500 dark:text-gray-400"
                    >
                        Powerful tools and AI-driven insights integrated into one cohesive platform designed for elite career preparation.
                    </motion.p>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            variants={itemVariants}
                            whileHover={{
                                y: -10,
                                transition: { duration: 0.3 }
                            }}
                            className="group p-8 bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-3xl shadow-xl shadow-gray-200/20 dark:shadow-none hover:shadow-2xl hover:shadow-emerald-500/10 dark:hover:border-emerald-500/30 transition-all cursor-default"
                        >
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-lg`}>
                                <feature.icon size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-emerald-500 transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Features;
