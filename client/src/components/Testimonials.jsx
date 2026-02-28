import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: 'Aniket Nayak',
        role: 'Software Engineer @ TCS',
        content: "PlacementAI's mock interviews were a game changer. The AI caught behavioral ticks I didn't even know I had.",
        rating: 5,
        img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aniket'
    },
    {
        name: 'Priya Sharma',
        role: 'Product Manager @ Google',
        content: "The resume builder score audit is incredibly precise. It helped me land my dream role by optimizing for ATS.",
        rating: 5,
        img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya'
    },
    {
        name: 'Rahul Gupta',
        role: 'Analyst @ Accenture',
        content: "The Time Machine analytics predicted my success probability and pointed out exactly which skill gaps to bridge.",
        rating: 5,
        img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul'
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="py-24 bg-[#f7fffb] dark:bg-[#000c14]/50 transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="badge-primary mb-4">Social Proof</h2>
                    <h2 className="text-4xl md:text-5xl font-black font-display text-gray-900 dark:text-white mb-6 tracking-tight">
                        Loved by <span className="text-emerald-500">Ambitious Students</span>
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 text-lg">
                        Join thousands of successful candidates who transformed their careers using our platform.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="p-8 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl shadow-xl shadow-gray-200/50 dark:shadow-none hover:border-emerald-500/30 transition-all group"
                        >
                            <div className="flex items-center gap-1 mb-6">
                                {[...Array(t.rating)].map((_, i) => (
                                    <Star key={i} size={16} className="fill-emerald-500 text-emerald-500" />
                                ))}
                            </div>

                            <div className="relative mb-8">
                                <Quote className="absolute -top-4 -left-4 text-emerald-500/10 group-hover:text-emerald-500/20 transition-colors" size={64} />
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed relative z-10 italic">
                                    "{t.content}"
                                </p>
                            </div>

                            <div className="flex items-center gap-4 pt-6 border-t border-gray-100 dark:border-white/5">
                                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-emerald-500/20">
                                    <img src={t.img} alt={t.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 dark:text-white leading-tight">{t.name}</h4>
                                    <p className="text-xs font-black text-emerald-500 uppercase tracking-tighter mt-1">{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
