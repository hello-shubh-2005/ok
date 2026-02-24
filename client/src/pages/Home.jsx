import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { ArrowRight, Zap, Target, Award, TrendingUp, Users } from 'lucide-react';
import '../styles/pages/home.css';

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();

  const features = [
    {
      icon: Zap,
      title: 'AI Mock Interviews',
      description: 'Practice with intelligent AI interviewers that adapt to your responses',
    },
    {
      icon: Target,
      title: 'Aptitude Practice',
      description: 'Master 1000+ aptitude questions across all topics',
    },
    {
      icon: Award,
      title: 'Skill Building',
      description: 'Develop soft skills through interactive games and training',
    },
    {
      icon: TrendingUp,
      title: 'Analytics',
      description: 'Track your progress with detailed performance analytics',
    },
    {
      icon: Users,
      title: 'HR Coaching',
      description: 'Prepare for HR round with AI-powered evaluation',
    },
    {
      icon: Award,
      title: 'Resume Builder',
      description: 'Create ATS-optimized professional resumes',
    },
  ];

  const stats = [
    { label: 'Active Users', value: '10,000+' },
    { label: 'Interviews Conducted', value: '50,000+' },
    { label: 'Success Rate', value: '92%' },
    { label: 'Companies', value: '6+' },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Master Your Interviews with AI</h1>
          <p>
            Interview.AI provides real-time AI mock interviews, intelligent question
            generation, and comprehensive preparation tools to help you ace your interviews.
          </p>

          <div className="hero-actions">
            {isAuthenticated ? (
              <>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => navigate('/dashboard')}
                  icon={ArrowRight}
                >
                  Go to Dashboard
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => navigate('/interviews/create')}
                >
                  Start Interview
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => navigate('/register')}
                  icon={ArrowRight}
                >
                  Get Started Free
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => navigate('/login')}
                >
                  Sign In
                </Button>
              </>
            )}
          </div>

          <p className="hero-subtext">
            Join 10,000+ students preparing for their dream jobs
          </p>
        </div>

        <div className="hero-illustration">
          <div className="illustration-box">
            <span className="illustration-text">🎯</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="section-header">
          <h2>Powerful Features</h2>
          <p>Everything you need to ace your interviews</p>
        </div>

        <div className="features-grid">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <Card key={idx} className="feature-card" padding="lg" hoverable>
                <div className="feature-icon">
                  <Icon size={32} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <h2>Trusted by Thousands</h2>
        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat">
              <p className="stat-value">{stat.value}</p>
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h4>Create Account</h4>
            <p>Sign up and set your interview goals</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">2</div>
            <h4>Practice</h4>
            <p>Take AI mock interviews and practice questions</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">3</div>
            <h4>Improve</h4>
            <p>Get AI feedback and track your progress</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">4</div>
            <h4>Succeed</h4>
            <p>Land your dream job with confidence</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready to Start?</h2>
        <p>Join thousands of successful candidates</p>
        <Button
          variant="primary"
          size="lg"
          onClick={() => navigate(isAuthenticated ? '/dashboard' : '/register')}
        >
          {isAuthenticated ? 'Go to Dashboard' : 'Sign Up Free'}
        </Button>
      </section>
    </div>
  );
};

export default Home;