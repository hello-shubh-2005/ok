import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Rocket } from 'lucide-react';

const CTA = () => {
    return (
        <section className="py-24 bg-white dark:bg-[#000c14] relative overflow-hidden">
            <div className="max-w-5xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative rounded-[3rem] bg-emerald-500 p-12 md:p-20 text-center overflow-hidden shadow-2xl shadow-emerald-500/20"
                >
                    {/* Background Decorative Circles */}
                    <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-400/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />

                    <div className="relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 border border-white/30 text-white mb-8"
                        >
                            <Sparkles size={16} />
                            <span className="text-xs font-black uppercase tracking-widest">Limited Spots for Beta</span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-6xl font-black font-display text-white mb-8 leading-tight"
                        >
                            Start Your Placement <br /> Journey Today
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-emerald-50 text-lg mb-12 max-w-2xl mx-auto font-medium"
                        >
                            Unlock every AI tool, practice session, and company-specific guide. 100% money-back guarantee if you don't feel more confident in 30 days.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-4"
                        >
                            <button className="h-14 px-10 bg-white text-emerald-600 font-black rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3">
                                Join Now Free
                                <Rocket size={20} className="text-emerald-500" />
                            </button>
                            <button className="h-14 px-10 bg-white/10 text-white font-black rounded-2xl border border-white/20 hover:bg-white/20 transition-all">
                                Talk to Alumni
                            </button>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;
