import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useForm from '../hooks/useForm';
import useAuth from '../hooks/useAuth';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import '../styles/pages/auth.css';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [error, setError] = useState('');

  const { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit } =
    useForm(
      { email: '', password: '' },
      async (formValues) => {
        setError('');
        const result = await login(formValues.email, formValues.password);

        if (result.success) {
          navigate('/dashboard');
        } else {
          setError(result.error);
        }
      },
      (values) => {
        const formErrors = {};

        if (!values.email) {
          formErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
          formErrors.email = 'Invalid email address';
        }

        if (!values.password) {
          formErrors.password = 'Password is required';
        } else if (values.password.length < 6) {
          formErrors.password = 'Password must be at least 6 characters';
        }

        return formErrors;
      }
    );

  return (
    <div className="auth-container">
      <div className="auth-background">
        <div className="bg-circle circle-1"></div>
        <div className="bg-circle circle-2"></div>
        <div className="bg-circle circle-3"></div>
      </div>

      <div className="auth-wrapper">
        {/* Left Section - Branding */}
        <div className="auth-branding">
          <div className="auth-logo">
            <span>📚</span>
          </div>
          <h1>Interview.AI</h1>
          <p>Master your interviews with AI-powered practice</p>

          <div className="auth-features">
            <div className="feature">
              <span className="feature-icon">🎯</span>
              <p>Real-time AI Interviews</p>
            </div>
            <div className="feature">
              <span className="feature-icon">📊</span>
              <p>Detailed Analytics</p>
            </div>
            <div className="feature">
              <span className="feature-icon">🏆</span>
              <p>Track Your Progress</p>
            </div>
          </div>
        </div>

        {/* Right Section - Form */}
        <div className="auth-form-section">
          <div className="auth-form-wrapper">
            <h2>Welcome Back</h2>
            <p>Sign in to continue your interview preparation</p>

            {error && <div className="auth-error">{error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
              <Input
                label="Email Address"
                type="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="you@example.com"
                icon={Mail}
                error={touched.email && errors.email}
                required
              />

              <Input
                label="Password"
                type="password"
                name="password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="••••••••"
                icon={Lock}
                error={touched.password && errors.password}
                required
              />

              <div className="auth-form-footer">
                <a href="#" className="forgot-password">
                  Forgot Password?
                </a>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                loading={isSubmitting}
                fullWidth
                className="auth-submit-btn"
              >
                Sign In
                <ArrowRight size={20} />
              </Button>
            </form>

            <div className="auth-divider">
              <span>Don't have an account?</span>
            </div>

            <Button
              type="button"
              variant="outline"
              fullWidth
              onClick={() => navigate('/register')}
            >
              Create Account
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;