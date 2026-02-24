import { useState, useEffect } from 'react';
import api from '../services/api';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { Download, Calendar, TrendingUp, BarChart3, Target, Zap } from 'lucide-react';
import '../styles/pages/analytics.css';

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [timeRange, setTimeRange] = useState(30);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.get(`/analytics/detailed?timeRange=${timeRange}`);
        setAnalytics(res.data.data);
      } catch (error) {
        console.error('Error fetching analytics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [timeRange]);

  if (loading) {
    return <div className="analytics-loading">Loading analytics...</div>;
  }

  return (
    <div className="analytics-container">
      {/* Header */}
      <div className="analytics-header">
        <div>
          <h1>Performance Analytics</h1>
          <p>Track your interview preparation progress</p>
        </div>
        <div className="header-actions">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(parseInt(e.target.value))}
            className="time-range-select"
          >
            <option value={7}>Last 7 days</option>
            <option value={30}>Last 30 days</option>
            <option value={90}>Last 90 days</option>
          </select>
          <Button icon={Download} variant="outline">
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="metrics-grid">
        <Card padding="md" className="metric-card">
          <div className="metric-icon interviews">
            <Zap size={24} />
          </div>
          <h3>Total Interviews</h3>
          <p className="metric-value">{analytics?.interviewAnalytics?.total || 0}</p>
          <p className="metric-change">+{analytics?.interviewAnalytics?.completed || 0} completed</p>
        </Card>

        <Card padding="md" className="metric-card">
          <div className="metric-icon score">
            <BarChart3 size={24} />
          </div>
          <h3>Avg Technical Score</h3>
          <p className="metric-value">{Math.round(analytics?.interviewAnalytics?.categoryProgress?.technical || 0)}%</p>
          <p className="metric-change">Technical Skills</p>
        </Card>

        <Card padding="md" className="metric-card">
          <div className="metric-icon communication">
            <Target size={24} />
          </div>
          <h3>Avg Communication</h3>
          <p className="metric-value">{Math.round(analytics?.interviewAnalytics?.categoryProgress?.communication || 0)}%</p>
          <p className="metric-change">Soft Skills</p>
        </Card>

        <Card padding="md" className="metric-card">
          <div className="metric-icon aptitude">
            <TrendingUp size={24} />
          </div>
          <h3>Aptitude Score</h3>
          <p className="metric-value">{Math.round(analytics?.aptitudeAnalytics?.averageScore || 0)}%</p>
          <p className="metric-change">{analytics?.aptitudeAnalytics?.total || 0} attempts</p>
        </Card>
      </div>

      {/* Score Trends */}
      <Card padding="lg" className="chart-card">
        <h2>Score Trends</h2>
        <div className="chart-placeholder">
          <p>📊 Interview Score Trends Chart</p>
          <p style={{ fontSize: '0.9rem', color: 'var(--gray-500)' }}>
            Visualizing your score progression over time
          </p>
        </div>
      </Card>

      {/* Category Breakdown */}
      <div className="breakdown-grid">
        <Card padding="lg">
          <h2>Interview Analysis</h2>
          <div className="breakdown-item">
            <span className="breakdown-label">Technical</span>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${analytics?.interviewAnalytics?.categoryProgress?.technical || 0}%`,
                  background: '#3b82f6',
                }}
              ></div>
            </div>
            <span className="breakdown-value">
              {Math.round(analytics?.interviewAnalytics?.categoryProgress?.technical || 0)}%
            </span>
          </div>

          <div className="breakdown-item">
            <span className="breakdown-label">Communication</span>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${analytics?.interviewAnalytics?.categoryProgress?.communication || 0}%`,
                  background: '#8b5cf6',
                }}
              ></div>
            </div>
            <span className="breakdown-value">
              {Math.round(analytics?.interviewAnalytics?.categoryProgress?.communication || 0)}%
            </span>
          </div>

          <div className="breakdown-item">
            <span className="breakdown-label">Confidence</span>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${analytics?.interviewAnalytics?.categoryProgress?.confidence || 0}%`,
                  background: '#f59e0b',
                }}
              ></div>
            </div>
            <span className="breakdown-value">
              {Math.round(analytics?.interviewAnalytics?.categoryProgress?.confidence || 0)}%
            </span>
          </div>
        </Card>

        <Card padding="lg">
          <h2>Aptitude Breakdown</h2>
          {analytics?.aptitudeAnalytics?.categoryBreakdown &&
            Object.entries(analytics.aptitudeAnalytics.categoryBreakdown).map(
              ([category, data]) => (
                <div key={category} className="breakdown-item">
                  <span className="breakdown-label">{category}</span>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${data.averageScore}%` }}
                    ></div>
                  </div>
                  <span className="breakdown-value">{Math.round(data.averageScore)}%</span>
                </div>
              )
            )}
        </Card>
      </div>

      {/* Insights */}
      <Card padding="lg" className="insights-card">
        <h2>📈 Key Insights</h2>
        <div className="insights-grid">
          <div className="insight">
            <h3>Strength</h3>
            <p>Your technical knowledge is improving steadily</p>
          </div>
          <div className="insight">
            <h3>Focus Area</h3>
            <p>Work on communication skills for better interview performance</p>
          </div>
          <div className="insight">
            <h3>Recommendation</h3>
            <p>Practice 2-3 interviews weekly for optimal progress</p>
          </div>
        </div>
      </Card>

      {/* Goals */}
      <Card padding="lg" className="goals-card">
        <h2>Your Goals</h2>
        <div className="goal">
          <div className="goal-header">
            <h3>Achieve 80% Average Score</h3>
            <Badge variant="success">On Track</Badge>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '65%' }}></div>
          </div>
          <p className="goal-status">Current: 65% | Target: 80%</p>
        </div>

        <div className="goal">
          <div className="goal-header">
            <h3>Complete 20 Interviews</h3>
            <Badge variant="info">In Progress</Badge>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '55%' }}></div>
          </div>
          <p className="goal-status">Completed: 11/20 | Remaining: 9</p>
        </div>
      </Card>
    </div>
  );
};

export default Analytics;