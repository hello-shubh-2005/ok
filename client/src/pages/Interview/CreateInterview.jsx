import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import useForm from '../../hooks/useForm';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Card from '../../components/ui/Card';
import { Plus, ArrowRight } from 'lucide-react';
import '../../styles/pages/interview-session.css';

const CreateInterview = () => {
  const navigate = useNavigate();
  const [interviewers, setInterviewers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInterviewers = async () => {
      try {
        const res = await api.get('/interviewers');
        setInterviewers(res.data.data || []);
      } catch (error) {
        console.error('Error fetching interviewers:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInterviewers();
  }, []);

  const { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit } =
    useForm(
      {
        interviewer: '',
        company: '',
        position: '',
        objective: 'General Interview Practice',
        durationMinutes: 15,
        interviewType: 'general',
      },
      async (formValues) => {
        try {
          const res = await api.post('/interviews', formValues);
          navigate(`/interviews/${res.data.data._id}`);
        } catch (error) {
          console.error('Error creating interview:', error);
        }
      },
      (values) => {
        const formErrors = {};

        if (!values.interviewer) {
          formErrors.interviewer = 'Please select an interviewer';
        }

        if (!values.interviewType) {
          formErrors.interviewType = 'Please select interview type';
        }

        return formErrors;
      }
    );

  if (loading) {
    return <div className="create-interview-loading">Loading interviewers...</div>;
  }

  return (
    <div className="create-interview-container">
      <div className="create-interview-header">
        <h1>Start Your Interview</h1>
        <p>Configure and begin your personalized mock interview session</p>
      </div>

      <div className="create-interview-content">
        <form onSubmit={handleSubmit} className="interview-form">
          {/* Interviewer Selection */}
          <div className="form-section">
            <h2>Select Your Interviewer</h2>
            <p className="section-description">
              Choose an AI interviewer with unique personality traits
            </p>

            <div className="interviewers-grid">
              {interviewers.map((interviewer) => (
                <label
                  key={interviewer._id}
                  className={`interviewer-card ${
                    values.interviewer === interviewer._id ? 'selected' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="interviewer"
                    value={interviewer._id}
                    checked={values.interviewer === interviewer._id}
                    onChange={handleChange}
                    style={{ display: 'none' }}
                  />

                  <div className="card-content">
                    <img
                      src={interviewer.image || 'https://via.placeholder.com/80'}
                      alt={interviewer.name}
                      className="interviewer-image"
                    />
                    <h3>{interviewer.name}</h3>
                    <p className="interviewer-description">
                      {interviewer.description}
                    </p>

                    <div className="personality-traits">
                      <div className="trait">
                        <span className="trait-label">Rapport</span>
                        <div className="trait-bar">
                          <div
                            className="trait-fill"
                            style={{
                              width: `${interviewer.stats?.rapport * 10 || 50}%`,
                            }}
                          ></div>
                        </div>
                      </div>
                      <div className="trait">
                        <span className="trait-label">Empathy</span>
                        <div className="trait-bar">
                          <div
                            className="trait-fill"
                            style={{
                              width: `${interviewer.stats?.empathy * 10 || 50}%`,
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </label>
              ))}
            </div>

            {errors.interviewer && (
              <p className="error-message">{errors.interviewer}</p>
            )}
          </div>

          {/* Interview Details */}
          <div className="form-section">
            <h2>Interview Details</h2>

            <div className="form-row">
              <Input
                label="Company (Optional)"
                name="company"
                value={values.company}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="e.g., Google, Amazon, Microsoft"
              />
              <Input
                label="Position (Optional)"
                name="position"
                value={values.position}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="e.g., Software Engineer, Product Manager"
              />
            </div>

            <div className="form-row">
              <Select
                label="Interview Type"
                name="interviewType"
                value={values.interviewType}
                onChange={handleChange}
                onBlur={handleBlur}
                options={[
                  { value: 'general', label: 'General' },
                  { value: 'technical', label: 'Technical' },
                  { value: 'behavioral', label: 'Behavioral' },
                  { value: 'hr', label: 'HR' },
                  { value: 'system-design', label: 'System Design' },
                ]}
                error={touched.interviewType && errors.interviewType}
                required
              />
              <Select
                label="Duration"
                name="durationMinutes"
                value={values.durationMinutes}
                onChange={handleChange}
                options={[
                  { value: 5, label: '5 minutes' },
                  { value: 10, label: '10 minutes' },
                  { value: 15, label: '15 minutes (Recommended)' },
                  { value: 20, label: '20 minutes' },
                  { value: 30, label: '30 minutes' },
                ]}
              />
            </div>

            <div className="form-group">
              <label>Interview Objective</label>
              <textarea
                name="objective"
                value={values.objective}
                onChange={handleChange}
                onBlur={handleBlur}
                rows="4"
                placeholder="What do you want to focus on in this interview? (Optional)"
                className="form-textarea"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="form-actions">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/interviews')}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || !values.interviewer}
              loading={isSubmitting}
            >
              {isSubmitting ? 'Starting Interview...' : 'Start Interview'}
              <ArrowRight size={20} />
            </Button>
          </div>
        </form>

        {/* Info Sidebar */}
        <div className="info-sidebar">
          <Card padding="lg">
            <h3>💡 Pro Tips</h3>
            <ul className="tips-list">
              <li>Choose an interviewer based on your needs</li>
              <li>Set clear interview objectives</li>
              <li>Use longer durations for comprehensive practice</li>
              <li>Find a quiet, well-lit space</li>
              <li>Have a pen and paper ready</li>
              <li>Review feedback after each interview</li>
            </ul>
          </Card>

          <Card padding="lg">
            <h3>⏱️ Time Recommendations</h3>
            <ul className="tips-list">
              <li>
                <strong>Quick (5 min):</strong> Practice specific answers
              </li>
              <li>
                <strong>Standard (15 min):</strong> Full interview simulation
              </li>
              <li>
                <strong>Full (30 min):</strong> Complete preparation
              </li>
            </ul>
          </Card>

          <Card padding="lg">
            <h3>🎯 Interview Types</h3>
            <ul className="tips-list">
              <li>
                <strong>Technical:</strong> Code & algorithm questions
              </li>
              <li>
                <strong>Behavioral:</strong> STAR method questions
              </li>
              <li>
                <strong>HR:</strong> HR-specific questions
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CreateInterview;