import { useNavigate } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Mail } from 'lucide-react';
import '../../styles/components/footer.css';

const Footer = () => {
  const navigate = useNavigate();

  const footerLinks = {
    Product: [
      { label: 'Interviews', path: '/interviews' },
      { label: 'Aptitude Practice', path: '/aptitude' },
      { label: 'Resume Builder', path: '/resume' },
      { label: 'Analytics', path: '/analytics' },
    ],
    Company: [
      { label: 'About Us', path: '#' },
      { label: 'Blog', path: '#' },
      { label: 'Careers', path: '#' },
      { label: 'Contact', path: '#' },
    ],
    Resources: [
      { label: 'Help Center', path: '#' },
      { label: 'Documentation', path: '#' },
      { label: 'FAQ', path: '#' },
      { label: 'Community', path: '#' },
    ],
    Legal: [
      { label: 'Privacy Policy', path: '#' },
      { label: 'Terms of Service', path: '#' },
      { label: 'Cookie Policy', path: '#' },
    ],
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-container">
          {/* Brand Section */}
          <div className="footer-section brand">
            <div className="footer-logo">
              <span className="logo-icon">📚</span>
              <h3>Interview.AI</h3>
            </div>
            <p>Master your interviews with AI-powered practice and personalized feedback.</p>
            <div className="social-links">
              <a href="#" title="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" title="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" title="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="#" title="Instagram">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Links Section */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="footer-section">
              <h4>{category}</h4>
              <ul>
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.path} onClick={() => link.path.startsWith('/') && navigate(link.path)}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter Section */}
          <div className="footer-section newsletter">
            <h4>Stay Updated</h4>
            <p>Subscribe to our newsletter for tips and updates.</p>
            <form className="newsletter-form">
              <input
                type="email"
                placeholder="your@email.com"
                className="newsletter-input"
              />
              <button type="submit" className="newsletter-button">
                <Mail size={16} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <p>&copy; 2024 Interview.AI. All rights reserved.</p>
          <p>Made with ❤️ for aspiring professionals</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;