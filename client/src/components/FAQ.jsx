import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Plus, Minus } from 'lucide-react';

const faqs = [
    {
        question: 'How accurate is the AI feedback?',
        answer: 'Our AI engine is trained on thousands of successful interview transcripts and behavioral patterns, offering a 92% accuracy rate in identifying common mistakes and areas for improvement.'
    },
    {
        question: 'Can I practice interviews for specific companies?',
        answer: 'Yes! We have a "Dream Company Prep" module specifically designed for major players like Google, TCS, Infosys, and Accenture with their actual selection patterns.'
    },
    {
        question: 'Is my data secure and private?',
        answer: 'Absolutely. We use enterprise-grade encryption for all interview recordings and personal data. Your practice sessions are private and only used to generate your personalized reports.'
    },
    {
        question: 'Do you offer a free tier?',
        answer: 'Yes, we offer a "Free Forever" tier that includes basic AI mock interviews and our resume auditing tool to get you started.'
    },
    {
        question: 'How does the Time Machine analytics work?',
        answer: 'It analyzes your current skill levels across technical, aptitude, and HR rounds to predict your probability of success for specific salary brackets and company tiers.'
    }
];

const FAQItem = ({ faq, isOpen, toggle }) => {
    return (
        <div className={`mb-4 rounded-2xl transition-all duration-300 ${isOpen ? 'bg-white dark:bg-white/10 shadow-xl border border-emerald-500/20' : 'bg-gray-50 dark:bg-white/5 border border-transparent hover:border-emerald-500/10'}`}>
            <button
                onClick={toggle}
                className="w-full p-6 text-left flex items-center justify-between gap-4"
            >
                <span className="font-bold text-gray-900 dark:text-white sm:text-lg">
                    {faq.question}
                </span>
                <div className={`p-2 rounded-lg transition-all duration-300 ${isOpen ? 'bg-emerald-500 text-white rotate-180' : 'bg-gray-200 dark:bg-white/10 text-gray-500 dark:text-gray-400'}`}>
                    <ChevronDown size={20} />
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                    >
                        <div className="p-6 pt-0 text-gray-500 dark:text-gray-400 leading-relaxed border-t border-gray-100 dark:border-white/5 mt-2">
                            {faq.answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section id="faq" className="py-24 bg-[#f7fffb] dark:bg-[#000c14] transition-colors duration-500">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="badge-primary mb-4">Support</h2>
                    <h2 className="text-4xl md:text-5xl font-black font-display text-gray-900 dark:text-white mb-6">
                        Frequently Asked <span className="gradient-text">Questions</span>
                    </h2>
                </div>

                <div>
                    {faqs.map((faq, i) => (
                        <FAQItem
                            key={i}
                            faq={faq}
                            isOpen={openIndex === i}
                            toggle={() => setOpenIndex(openIndex === i ? -1 : i)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
