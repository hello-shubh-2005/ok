import { motion } from 'framer-motion';
import { Send, User, Sparkles, MessageCircle } from 'lucide-react';

const ChatbotSection = () => {
    const messages = [
        { role: 'user', content: 'Can you check my resume for Google?', time: '2:14 PM' },
        {
            role: 'ai',
            content: "Of course! Looking at your resume, you should highlight your 'System Design' project more. Also, Google values open-source contributions—try adding your GitHub profile.",
            time: '2:15 PM'
        },
        { role: 'user', content: 'Thanks! How should I prepare for the coding round?', time: '2:16 PM' }
    ];

    return (
        <section className="py-24 bg-[#F8FAFC] dark:bg-[#000c14]/50 transition-colors overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="badge-primary mb-4">24/7 AI Assistant</h2>
                    <h2 className="text-4xl md:text-5xl font-black font-display text-gray-900 dark:text-white mb-8 tracking-tight">
                        Your Personal <span className="text-emerald-500">Career Coach</span>
                    </h2>
                    <div className="space-y-6">
                        {[
                            { title: 'Resume Review', desc: 'Instant feedback on your resume structure and keyword density.' },
                            { title: 'Interview Guidance', desc: 'Step-by-step prep strategies for any company you target.' },
                            { title: 'Career Advice', desc: 'Real-time answers to your burning career questions.' }
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex gap-4 p-4 rounded-2xl hover:bg-white dark:hover:bg-white/5 hover:shadow-lg transition-all"
                            >
                                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                                    <Sparkles size={18} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 dark:text-white">{feature.title}</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{feature.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    {/* Decorative Elements */}
                    <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl" />

                    <div className="bg-white dark:bg-white/5 rounded-3xl border border-gray-200 dark:border-white/10 shadow-2xl overflow-hidden relative z-10">
                        {/* Header */}
                        <div className="bg-emerald-500 p-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white">
                                    <Sparkles size={16} />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-white">PlacementAI Bot</h4>
                                    <p className="text-[10px] text-emerald-100 uppercase font-black">Online Now</p>
                                </div>
                            </div>
                            <div className="flex gap-1">
                                <div className="w-2 h-2 rounded-full bg-white/40"></div>
                                <div className="w-2 h-2 rounded-full bg-white/40"></div>
                            </div>
                        </div>

                        {/* Chat Body */}
                        <div className="p-6 h-80 overflow-y-auto space-y-4 bg-gray-50 dark:bg-transparent">
                            {messages.map((msg, i) => (
                                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`flex gap-2 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                        <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-gray-200 dark:bg-white/10' : 'bg-emerald-500'}`}>
                                            {msg.role === 'user' ? <User size={12} className="text-gray-500" /> : <Sparkles size={12} className="text-white" />}
                                        </div>
                                        <div>
                                            <div className={`px-4 py-3 rounded-2xl text-[13px] ${msg.role === 'user' ? 'bg-white dark:bg-emerald-500 dark:text-white rounded-tr-none' : 'bg-emerald-500 text-white rounded-tl-none shadow-md shadow-emerald-500/20'}`}>
                                                {msg.content}
                                            </div>
                                            <p className={`text-[9px] text-gray-400 font-bold mt-1 ${msg.role === 'user' ? 'text-right' : ''}`}>{msg.time}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input Footer */}
                        <div className="p-4 bg-white dark:bg-white/5 border-t border-gray-100 dark:border-white/10 flex gap-2">
                            <div className="flex-1 h-10 px-4 bg-gray-100 dark:bg-white/5 rounded-xl flex items-center text-[13px] text-gray-400">Ask your next question...</div>
                            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center"><Send size={16} /></div>
                        </div>
                    </div>

                    <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="absolute -bottom-6 -left-6 w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-xl shadow-emerald-500/20 z-20 cursor-pointer"
                    >
                        <MessageCircle size={32} />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default ChatbotSection;
