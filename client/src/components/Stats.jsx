import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const Counter = ({ value, duration = 2 }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const end = parseInt(value.replace(/\D/g, ''));
            if (start === end) return;

            let totalMiliseconds = duration * 1000;
            let incrementTime = totalMiliseconds / end;

            let timer = setInterval(() => {
                start += Math.ceil(end / 100);
                if (start >= end) {
                    setCount(end);
                    clearInterval(timer);
                } else {
                    setCount(start);
                }
            }, 20);

            return () => clearInterval(timer);
        }
    }, [isInView, value, duration]);

    const suffix = value.replace(/[0-9]/g, '');

    return (
        <span ref={ref} className="tabular-nums">
            {count.toLocaleString()}{suffix}
        </span>
    );
};

const stats = [
    { label: 'Active Students', value: '7600+' },
    { label: 'Interviews Practiced', value: '38000+' },
    { label: 'Practice Problems', value: '760+' },
    { label: 'Success Rate', value: '72%' }
];

const Stats = () => {
    return (
        <section className="py-20 bg-emerald-500 text-white relative overflow-hidden">
            {/* Decorative Blur */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/20 blur-[100px] rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-400/30 blur-[120px] rounded-full translate-x-1/4 translate-y-1/4" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="text-center"
                        >
                            <h3 className="text-4xl md:text-6xl font-black font-display mb-2 drop-shadow-md">
                                <Counter value={stat.value} />
                            </h3>
                            <p className="text-sm md:text-base font-bold text-emerald-100 uppercase tracking-widest">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
