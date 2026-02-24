import { useState, useEffect } from 'react';
import api from '../services/api';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { TrendingUp, BarChart3, Target, Zap, ArrowRight } from 'lucide-react';
import '../styles/pages/time-machine.css';

const TimeMachine = () => {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState(90);

  useEffect(() => {
    fetchPrediction();
  }, []);

  const fetchPrediction = async () => {
    try {
      setLoading(true);
      const res = await api.get('/timemachine/latest');
      setPrediction(res.data.data);
    } catch (error) {
      console.error('Error fetching prediction:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateNewPrediction = async () => {
    try {
      setLoading(true);
      const res = await api.post('/timemachine/predict', { timeframe });
      setPrediction(res.data.data.prediction);
    } catch (error) {
      console.error('Error generating prediction:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="time-machine-loading">Loading predictions...</div>;
  }

  if (!prediction) {
    return (
      <div className="time-machine-container">
        <div className="empty-prediction">
          <div className="illustration">🔮</div>
          <h2>No Prediction Yet</h2>
          <p>Generate your first future prediction to see insights</p>
          <Button
            onClick={generateNewPrediction}
            icon={Zap}
            variant="primary"
          >
            Generate Prediction
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="time-machine-container">
      {/* Header */}
      <div className="tm-header">
        <div>
          <h1>🔮 Time Machine</h1>
          <p>Predict your interview success and growth trajectory</p>
        </div>
        <Button
          onClick={generateNewPrediction}
          icon={Zap}
          variant="primary"
        >
          Regenerate Prediction
        </Button>
      </div>

      {/* Success Probability */}
      <Card className="tm-card probability-card" padding="lg">
        <h2>Success Probability</h2>
        <div className="probability-display">
          <div className="probability-circle">
            <span className="probability-value">
              {Math.round(prediction.aiPrediction?.successProbability || 0)}%
            </span>
            <span className="probability-label">Likely to Succeed</span>
          </div>
          <div className="probability-info">
            <p>
              Based on your current performance and practice patterns, you have
              a {Math.round(prediction.aiPrediction?.successProbability || 0)}% chance of
              success in your next interview.
            </p>
            <div className="probability-factors">
              <h3>Key Factors:</h3>
              <ul>
                {prediction.aiPrediction?.strengths?.map((strength, idx) => (
                  <li key={idx}>✓ {strength}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Card>

      {/* Growth Projection */}
      <Card className="tm-card growth-card" padding="lg">
        <h2>Growth Projection</h2>
        <div className="growth-stats">
          <div className="growth-stat">
            <span className="label">Current Score</span>
            <span className="value">
              {prediction.growthProjection?.current || 0}%
            </span>
          </div>
          <div className="growth-arrow">→</div>
          <div className="growth-stat">
            <span className="label">Projected Score ({timeframe} days)</span>
            <span className="value">
              {prediction.growthProjection?.projected || 0}%
            </span>
          </div>
          <div className="growth-improvement">
            <span className="improvement-badge">
              +{prediction.growthProjection?.improvement || 0}%
            </span>
          </div>
        </div>

        <div className="projection-visualization">
          <div className="timeline">
            <div className="timeline-point">
              <span className="point-value">
                {prediction.growthProjection?.current || 0}%
              </span>
              <span className="point-label">Now</span>
            </div>
            <div className="timeline-line">
              <div
                className="timeline-fill"
                style={{
                  width: `${
                    ((prediction.growthProjection?.projected || 0) -
                      (prediction.growthProjection?.current || 0)) *
                    3
                  }px`,
                }}
              ></div>
            </div>
            <div className="timeline-point">
              <span className="point-value">
                {prediction.growthProjection?.projected || 0}%
              </span>
              <span className="point-label">{timeframe} Days</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Salary Prediction */}
      <Card className="tm-card salary-card" padding="lg">
        <h2>Estimated Package</h2>
        <div className="salary-display">
          <div className="salary-amount">
            <span className="currency">₹</span>
            <span className="amount">
              {prediction.aiPrediction?.estimatedCTC?.split(' ')[0] || '3.5'}
            </span>
            <span className="unit">LPA</span>
          </div>
          <p className="salary-timeline">
            Expected: {prediction.aiPrediction?.timeline || '6 months'}
          </p>
        </div>
      </Card>

      {/* Strengths & Weaknesses */}
      <div className="tm-grid">
        <Card className="tm-card" padding="lg">
          <h2>💪 Your Strengths</h2>
          <ul className="strength-list">
            {prediction.strengths?.map((strength, idx) => (
              <li key={idx}>
                <span className="strength-icon">✓</span>
                {strength}
              </li>
            ))}
          </ul>
        </Card>

        <Card className="tm-card" padding="lg">
          <h2>📈 Areas to Improve</h2>
          <ul className="weakness-list">
            {prediction.weaknesses?.map((weakness, idx) => (
              <li key={idx}>
                <span className="weakness-icon">!</span>
                {weakness}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Recommendations */}
      <Card className="tm-card recommendations" padding="lg">
        <h2>🎯 Recommendations</h2>
        <div className="recommendations-list">
          {prediction.aiPrediction?.recommendations?.map((rec, idx) => (
            <div key={idx} className="recommendation-item">
              <span className="rec-number">{idx + 1}</span>
              <p>{rec}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Action Items */}
      <Card className="tm-card action-items" padding="lg">
        <h2>📋 Action Plan</h2>
        <div className="action-list">
          <div className="action-item">
            <span className="action-icon">📚</span>
            <div>
              <h4>Focus on Weak Areas</h4>
              <p>Practice questions on identified weak topics</p>
            </div>
          </div>
          <div className="action-item">
            <span className="action-icon">🎯</span>
            <div>
              <h4>Consistent Practice</h4>
              <p>Take 2-3 interviews per week for optimal improvement</p>
            </div>
          </div>
          <div className="action-item">
            <span className="action-icon">📊</span>
            <div>
              <h4>Track Progress</h4>
              <p>Monitor your analytics to ensure continuous improvement</p>
            </div>
          </div>
          <div className="action-item">
            <span className="action-icon">💬</span>
            <div>
              <h4>Improve Communication</h4>
              <p>Work on soft skills and communication abilities</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default TimeMachine;