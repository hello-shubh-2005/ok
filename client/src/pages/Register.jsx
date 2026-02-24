import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useForm from '../hooks/useForm';
import useAuth from '../hooks/useAuth';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';
import '../styles/pages/auth.css';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [error, setError] = useState('');

  const { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit } =
    useForm(
      {
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
      },
      async (formValues) => {
        setError('');

        if (formValues.password !== formValues.confirmPassword) {
          setError('Passwords do not match');
          return;
        }

        const result = await register(
          formValues.name,
          formValues.email,
          formValues.password,
          formValues.confirmPassword
        );

        if (result.success) {
          navigate('/dashboard');
        } else {
          setError(result.error);
        }
      },
      (values) => {
        const formErrors = {};

        if (!values.name || values.name.trim().length < 2) {
          formErrors.name = 'Name must be at least 2 characters';
        }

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

        if (!values.confirmPassword) {
          formErrors.confirmPassword = 'Please confirm password';
        } else if (values.confirmPassword !== values.password) {
          formErrors.confirmPassword = 'Passwords do not match';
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
          <p>Start your interview preparation journey today</p>

          <div className="auth-features">
            <div className="feature">
              <span className="feature-icon">🚀</span>
              <p>Get Started in Minutes</p>
            </div>
            <div className="feature">
              <span className="feature-icon">🎓</span>
              <p>Learn from Experts</p>
            </div>
            <div className="feature">
              <span className="feature-icon">💪</span>
              <p>Build Your Skills</p>
            </div>
          </div>
        </div>

        {/* Right Section - Form */}
        <div className="auth-form-section">
          <div className="auth-form-wrapper">
            <h2>Create Account</h2>
            <p>Join thousands of candidates preparing for interviews</p>

            {error && <div className="auth-error">{error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
              <Input
                label="Full Name"
                type="text"
                name="name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="John Doe"
                icon={User}
                error={touched.name && errors.name}
                required
              />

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

              <Input
                label="Confirm Password"
                type="password"
                name="confirmPassword"
                value={values.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="••••••••"
                icon={Lock}
                error={touched.confirmPassword && errors.confirmPassword}
                required
              />

              <div className="auth-terms">
                <input type="checkbox" id="terms" required />
                <label htmlFor="terms">
                  I agree to the{' '}
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    Privacy Policy
                  </a>
                </label>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                loading={isSubmitting}
                fullWidth
                className="auth-submit-btn"
              >
                Create Account
                <ArrowRight size={20} />
              </Button>
            </form>

            <div className="auth-divider">
              <span>Already have an account?</span>
            </div>

            <Button
              type="button"
              variant="outline"
              fullWidth
              onClick={() => navigate('/login')}
            >
              Sign In
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;