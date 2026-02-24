import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import { Home, ArrowLeft } from 'lucide-react';
import '../styles/pages/not-found.css';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <div className="error-code">404</div>
        <h1>Page Not Found</h1>
        <p>Oops! The page you're looking for doesn't exist.</p>

        <div className="error-actions">
          <Button
            onClick={() => navigate(-1)}
            icon={ArrowLeft}
            variant="outline"
          >
            Go Back
          </Button>
          <Button
            onClick={() => navigate('/dashboard')}
            icon={Home}
          >
            Go Home
          </Button>
        </div>

        <div className="error-illustration">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="90" fill="var(--primary-very-light)" />
            <circle cx="70" cy="80" r="8" fill="var(--primary)" />
            <circle cx="130" cy="80" r="8" fill="var(--primary)" />
            <path d="M 70 120 Q 100 140 130 120" stroke="var(--primary)" strokeWidth="4" fill="none" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default NotFound;