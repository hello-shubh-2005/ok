import { Link } from 'react-router-dom';
import { Sparkles, Twitter, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    const footerLinks = [
        {
            title: 'Product',
            links: ['AI Mock Interviews', 'Smart Resume Builder', 'Technical Practice', 'HR Coach']
        },
        {
            title: 'Company',
            links: ['About Us', 'Success Stories', 'Privacy Policy', 'Terms of Service']
        },
        {
            title: 'Resources',
            links: ['Placement Blog', 'Interview Prep Wiki', 'Sample Resumes', 'Aptitude Guide']
        },
        {
            title: 'Support',
            links: ['Help Center', 'API Documentation', 'Community Forum', 'Contact Us']
        }
    ];

    return (
        <footer className="pt-24 pb-12 bg-white dark:bg-[#000c14] text-dark-900 dark:text-white border-t border-gray-100 dark:border-white/5 relative overflow-hidden transition-colors duration-500">
            {/* Decorative Blur */}
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full translate-x-1/2 translate-y-1/2" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
                    <div className="col-span-2 lg:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-8 group">
                            <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white shadow-lg">
                                <Sparkles size={18} />
                            </div>
                            <span className="text-xl font-black font-display tracking-tight text-white">
                                Placement<span className="text-emerald-500">AI</span>
                            </span>
                        </Link>
                        <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-[200px]">
                            Empowering the next generation of engineers with data-driven career mastery.
                        </p>
                        <div className="flex gap-4">
                            {[Twitter, Linkedin, Github, Mail].map((Icon, i) => (
                                <a key={i} href="#" className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-emerald-500 hover:bg-emerald-500/10 transition-all">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {footerLinks.map((section, i) => (
                        <div key={i}>
                            <h4 className="font-black text-xs uppercase tracking-widest text-emerald-500 mb-8">{section.title}</h4>
                            <ul className="space-y-4">
                                {section.links.map((link, j) => (
                                    <li key={j}>
                                        <a href="#" className="text-sm font-bold text-gray-400 hover:text-emerald-400 transition-colors">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
                        © 2026 PlacementAI Platform. All rights reserved.
                    </p>
                    <div className="flex gap-8">
                        <span className="text-xs font-bold text-gray-500 hover:text-white cursor-pointer transition-colors uppercase tracking-widest">Privacy Policy</span>
                        <span className="text-xs font-bold text-gray-500 hover:text-white cursor-pointer transition-colors uppercase tracking-widest">Security</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
