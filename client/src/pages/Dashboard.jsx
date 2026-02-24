import { useState, useEffect } from 'react';
import api from '../services/api';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import {
  BarChart3,
  TrendingUp,
  Users,
  Clock,
  Target,
  Zap,
  ArrowRight,
  Calendar,
  Award,
} from 'lucide-react';
import '../styles/pages/dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentInterviews, setRecentInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, interviewsRes] = await Promise.all([
          api.get('/analytics/dashboard'),
          api.get('/interviews?limit=5'),
        ]);

        setStats(statsRes.data.data);
        setRecentInterviews(interviewsRes.data.data.interviews || []);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="dashboard-loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1>Welcome Back! 👋</h1>
          <p>Here's your interview preparation progress</p>
        </div>
        <Button icon={Zap} onClick={() => window.location.href = '/interviews/create'}>
          Start Interview
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <Card className="stat-card" padding="md">
          <div className="stat-header">
            <Users className="stat-icon" size={24} />
            <Badge variant="primary">+12% this month</Badge>
          </div>
          <h3>Total Interviews</h3>
          <p className="stat-value">{stats?.totalInterviews || 0}</p>
          <p className="stat-description">Completed interviews</p>
        </Card>

        <Card className="stat-card" padding="md">
          <div className="stat-header">
            <BarChart3 className="stat-icon" size={24} />
            <Badge variant="secondary">Improving</Badge>
          </div>
          <h3>Average Score</h3>
          <p className="stat-value">{stats?.averageInterviewScore || 0}%</p>
          <p className="stat-description">Overall performance</p>
        </Card>

        <Card className="stat-card" padding="md">
          <div className="stat-header">
            <Target className="stat-icon" size={24} />
            <Badge variant="success">On track</Badge>
          </div>
          <h3>Aptitude Score</h3>
          <p className="stat-value">{stats?.averageAptitudeScore || 0}%</p>
          <p className="stat-description">Practice average</p>
        </Card>

        <Card className="stat-card" padding="md">
          <div className="stat-header">
            <Clock className="stat-icon" size={24} />
            <Badge variant="info">Keep going</Badge>
          </div>
          <h3>Practice Hours</h3>
          <p className="stat-value">{stats?.practiceHours || 0}h</p>
          <p className="stat-description">Total practice time</p>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-grid">
        {/* Recent Interviews */}
        <Card className="dashboard-card" padding="lg">
          <div className="card-header">
            <h2>Recent Interviews</h2>
            <a href="/interviews" className="view-all">
              View All <ArrowRight size={16} />
            </a>
          </div>

          {recentInterviews.length > 0 ? (
            <div className="interviews-list">
              {recentInterviews.map((interview) => (
                <div key={interview._id} className="interview-item">
                  <div className="interview-info">
                    <h4>{interview.company || 'Mock Interview'}</h4>
                    <p>{interview.interviewType}</p>
                  </div>
                  <div className="interview-score">
                    <span className="score-badge">
                      {Math.round(interview.score?.overall || 0)}%
                    </span>
                    <p className="score-date">
                      {new Date(interview.completedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Zap size={48} />
              <p>No interviews yet. Start your first one!</p>
              <Button onClick={() => window.location.href = '/interviews/create'}>
                Create Interview
              </Button>
            </div>
          )}
        </Card>

        {/* Quick Actions */}
        <Card className="dashboard-card" padding="lg">
          <h2>Quick Actions</h2>
          <div className="quick-actions">
            <a href="/interviews/create" className="action-btn primary">
              <Zap size={20} />
              <span>Start Interview</span>
            </a>
            <a href="/aptitude" className="action-btn secondary">
              <Target size={20} />
              <span>Practice Aptitude</span>
            </a>
            <a href="/games" className="action-btn accent">
              <Award size={20} />
              <span>Play Games</span>
            </a>
            <a href="/resume" className="action-btn info">
              <Calendar size={20} />
              <span>Build Resume</span>
            </a>
            <a href="/softskills" className="action-btn success">
              <TrendingUp size={20} />
              <span>Soft Skills</span>
            </a>
            <a href="/analytics" className="action-btn warning">
              <BarChart3 size={20} />
              <span>View Analytics</span>
            </a>
          </div>
        </Card>
      </div>

      {/* Features Highlight */}
      <Card className="features-highlight" padding="lg">
        <h2>Recommended For You</h2>
        <div className="recommendations-grid">
          <div className="recommendation-card">
            <div className="recommendation-icon technical">T</div>
            <h3>Technical Interview</h3>
            <p>Practice coding and system design questions</p>
            <Button variant="outline" size="sm">
              Start <ArrowRight size={14} />
            </Button>
          </div>

          <div className="recommendation-card">
            <div className="recommendation-icon hr">H</div>
            <h3>HR Interview Coach</h3>
            <p>Prepare for HR round with AI evaluation</p>
            <Button variant="outline" size="sm">
              Start <ArrowRight size={14} />
            </Button>
          </div>

          <div className="recommendation-card">
            <div className="recommendation-icon aptitude">A</div>
            <h3>Aptitude Arena</h3>
            <p>Strengthen your quantitative and logical skills</p>
            <Button variant="outline" size="sm">
              Start <ArrowRight size={14} />
            </Button>
          </div>

          <div className="recommendation-card">
            <div className="recommendation-icon resume">R</div>
            <h3>Resume Builder</h3>
            <p>Create an ATS-optimized resume</p>
            <Button variant="outline" size="sm">
              Start <ArrowRight size={14} />
            </Button>
          </div>
        </div>
      </Card>

      {/* Progress Tracker */}
      <Card className="progress-tracker" padding="lg">
        <h2>Your Progress This Week</h2>
        <div className="progress-chart">
          <div className="progress-item">
            <span>Mon</span>
            <div className="bar" style={{ height: '40%' }}></div>
            <p>2 interviews</p>
          </div>
          <div className="progress-item">
            <span>Tue</span>
            <div className="bar" style={{ height: '60%' }}></div>
            <p>3 interviews</p>
          </div>
          <div className="progress-item">
            <span>Wed</span>
            <div className="bar" style={{ height: '30%' }}></div>
            <p>1 interview</p>
          </div>
          <div className="progress-item">
            <span>Thu</span>
            <div className="bar" style={{ height: '80%' }}></div>
            <p>4 interviews</p>
          </div>
          <div className="progress-item">
            <span>Fri</span>
            <div className="bar" style={{ height: '50%' }}></div>
            <p>2 interviews</p>
          </div>
          <div className="progress-item">
            <span>Sat</span>
            <div className="bar" style={{ height: '70%' }}></div>
            <p>3 interviews</p>
          </div>
          <div className="progress-item">
            <span>Sun</span>
            <div className="bar" style={{ height: '20%' }}></div>
            <p>1 interview</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;