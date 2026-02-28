import { Link } from 'react-router-dom';
import { Sparkles, Github, Linkedin, Twitter, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    Product: [
      { label: 'Mock Interviews', href: '/interviews' },
      { label: 'Aptitude Arena', href: '/aptitude' },
      { label: 'Resume Builder', href: '/resume' },
      { label: 'HR Coach', href: '/hrcoach' },
      { label: 'Time Machine', href: '/time-machine' },
    ],
    Resources: [
      { label: 'Learning Resources', href: '/resources' },
      { label: 'Dream Companies', href: '/dream-company' },
      { label: 'Placement Drives', href: '/placement-drives' },
      { label: 'Analytics', href: '/analytics' },
    ],
    Company: [
      { label: 'About Us', href: '#' },
      { label: 'Contact', href: '#' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
    ],
  };

  return (
    <footer className="bg-dark-900 text-dark-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-emerald-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-display text-white">MockMate</span>
            </div>
            <p className="text-dark-400 text-sm leading-relaxed max-w-sm mb-6">
              AI-powered placement preparation platform designed to help you ace interviews,
              build standout resumes, and land your dream job.
            </p>
            <div className="flex gap-3">
              {[Github, Linkedin, Twitter, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-dark-800 hover:bg-primary-500 flex items-center justify-center transition-colors group">
                  <Icon className="w-4 h-4 text-dark-400 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">{category}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="text-sm text-dark-400 hover:text-primary-400 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-dark-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-dark-500">
            © {new Date().getFullYear()} MockMate. All rights reserved.
          </p>
          <p className="text-sm text-dark-500 flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for students everywhere
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;