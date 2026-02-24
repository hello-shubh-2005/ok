import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { BarChart, LineChart, Download, Share2, ArrowLeft } from 'lucide-react';
import '../../styles/pages/interview-results.css';

const InterviewResults = () => {
  const { interviewId } = useParams();
  const navigate = useNavigate();
  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInterview = async () => {
      try {
        const res = await api.get(`/interviews/${interviewId}`);
        setInterview(res.data.data);
      } catch (error) {
        console.error('Error fetching interview:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInterview();
  }, [interviewId]);

  const downloadResults = () => {
    const element = document.createElement('a');
    const file = new Blob([JSON.stringify(interview, null, 2)], {
      type: 'application/json',
    });
    element.href = URL.createObjectURL(file);
    element.download = `interview-results-${interviewId}.json`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (loading) {
    return <div className="results-loading">Loading results...</div>;
  }

  if (!interview) {
    return <div className="results-error">Error loading interview results</div>;
  }

  const { score, feedback } = interview;

  return (
    <div className="interview-results-container">
      {/* Header */}
      <div className="results-header">
        <Button
          variant="outline"
          onClick={() => navigate('/interviews')}
          icon={ArrowLeft}
        >
          Back to Interviews
        </Button>
        <h1>Interview Results</h1>
        <div className="results-actions">
          <Button
            variant="outline"
            icon={Download}
            onClick={downloadResults}
          >
            Download
          </Button>
          <Button variant="outline" icon={Share2}>
            Share
          </Button>
        </div>
      </div>

      {/* Overall Score */}
      <Card className="overall-score-card" padding="lg">
        <div className="score-display">
          <div className="score-circle">
            <span className="score-value">{Math.round(score?.overall || 0)}</span>
            <span className="score-label">Overall Score</span>
          </div>

          <div className="score-interpretation">
            <h2>Performance Summary</h2>
            <p>
              {score?.overall >= 80
                ? 'Excellent performance! You demonstrated strong skills.'
                : score?.overall >= 70
                ? 'Good performance. Continue practicing to improve further.'
                : score?.overall >= 60
                ? 'Acceptable performance. Focus on weak areas.'
                : 'Keep practicing. There is room for significant improvement.'}
            </p>
          </div>
        </div>
      </Card>

      {/* Detailed Scores */}
      <div className="scores-grid">
        <Card padding="md">
          <h3>Technical Knowledge</h3>
          <div className="score-bar">
            <div
              className="score-fill"
              style={{ width: `${score?.technical || 0}%` }}
            ></div>
          </div>
          <p className="score-percentage">{Math.round(score?.technical || 0)}%</p>
        </Card>

        <Card padding="md">
          <h3>Communication</h3>
          <div className="score-bar">
            <div
              className="score-fill"
              style={{ width: `${score?.communication || 0}%` }}
            ></div>
          </div>
          <p className="score-percentage">{Math.round(score?.communication || 0)}%</p>
        </Card>

        <Card padding="md">
          <h3>Confidence</h3>
          <div className="score-bar">
            <div
              className="score-fill"
              style={{ width: `${score?.confidence || 0}%` }}
            ></div>
          </div>
          <p className="score-percentage">{Math.round(score?.confidence || 0)}%</p>
        </Card>

        <Card padding="md">
          <h3>Problem Solving</h3>
          <div className="score-bar">
            <div
              className="score-fill"
              style={{ width: `${score?.problemSolving || 0}%` }}
            ></div>
          </div>
          <p className="score-percentage">
            {Math.round(score?.problemSolving || 0)}%
          </p>
        </Card>
      </div>

      {/* Feedback Section */}
      {feedback && (
        <Card className="feedback-card" padding="lg">
          <h2>Detailed Feedback</h2>

          {feedback.overall && (
            <div className="feedback-section">
              <h3>Overall Assessment</h3>
              <p>{feedback.overall}</p>
            </div>
          )}

          {feedback.strengths && feedback.strengths.length > 0 && (
            <div className="feedback-section">
              <h3>Your Strengths</h3>
              <ul className="strength-list">
                {feedback.strengths.map((strength, index) => (
                  <li key={index}>
                    <span className="strength-icon">✓</span>
                    {strength}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {feedback.weaknesses && feedback.weaknesses.length > 0 && (
            <div className="feedback-section">
              <h3>Areas for Improvement</h3>
              <ul className="weakness-list">
                {feedback.weaknesses.map((weakness, index) => (
                  <li key={index}>
                    <span className="weakness-icon">!</span>
                    {weakness}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {feedback.improvements && feedback.improvements.length > 0 && (
            <div className="feedback-section">
              <h3>Recommended Improvements</h3>
              <ol className="improvements-list">
                {feedback.improvements.map((improvement, index) => (
                  <li key={index}>{improvement}</li>
                ))}
              </ol>
            </div>
          )}

          {feedback.redFlags && feedback.redFlags.length > 0 && (
            <div className="feedback-section red-flags">
              <h3>Important Notes</h3>
              <ul className="red-flags-list">
                {feedback.redFlags.map((flag, index) => (
                  <li key={index}>⚠️ {flag}</li>
                ))}
              </ul>
            </div>
          )}
        </Card>
      )}

      {/* Next Steps */}
      <Card className="next-steps-card" padding="lg">
        <h2>Next Steps</h2>
        <div className="next-steps-grid">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Review Feedback</h3>
            <p>Study the feedback and understand your weak areas.</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Practice More</h3>
            <p>Take more mock interviews to improve your skills.</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Focused Learning</h3>
            <p>Practice specific topics mentioned in the feedback.</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Track Progress</h3>
            <p>Monitor your improvement over time through analytics.</p>
          </div>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="results-actions-footer">
        <Button variant="outline" onClick={() => navigate('/interviews')}>
          View All Interviews
        </Button>
        <Button variant="primary" onClick={() => navigate('/interviews/create')}>
          Take Another Interview
        </Button>
      </div>
    </div>
  );
};

export default InterviewResults;