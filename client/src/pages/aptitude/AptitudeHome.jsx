import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Calculator, BookOpen, Brain, Target, ArrowRight } from 'lucide-react';
import '../../styles/pages/aptitude.css';

const AptitudeHome = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const res = await api.get('/aptitude/progress');
        setProgress(res.data.data);
      } catch (error) {
        console.error('Error fetching progress:', error);
      }
    };

    fetchProgress();
  }, []);

  const categories = [
    {
      id: 'quantitative',
      name: 'Quantitative Aptitude',
      description: 'Number systems, percentages, ratios, and more',
      icon: Calculator,
      topics: 10,
      color: '#3b82f6',
      progress: progress?.categoryProgress?.quantitative || 0,
    },
    {
      id: 'verbal',
      name: 'Verbal Ability',
      description: 'Comprehension, vocabulary, sentence correction',
      icon: BookOpen,
      topics: 6,
      color: '#8b5cf6',
      progress: progress?.categoryProgress?.verbal || 0,
    },
    {
      id: 'logical',
      name: 'Logical Reasoning',
      description: 'Series, analogies, coding-decoding, puzzles',
      icon: Brain,
      topics: 8,
      color: '#f59e0b',
      progress: progress?.categoryProgress?.logical || 0,
    },
  ];

  return (
    <div className="aptitude-container">
      {/* Header */}
      <div className="aptitude-header">
        <div>
          <h1>Aptitude Arena</h1>
          <p>Master aptitude with 1000+ curated questions</p>
        </div>
        <div className="header-stats">
          <div className="stat">
            <p className="stat-value">{progress?.topicsAttempted || 0}</p>
            <p className="stat-label">Topics Attempted</p>
          </div>
          <div className="stat">
            <p className="stat-value">{Math.round(progress?.averageScore || 0)}%</p>
            <p className="stat-label">Average Score</p>
          </div>
        </div>
      </div>

      {/* Overall Progress */}
      {progress && (
        <Card className="overall-progress" padding="lg">
          <h2>Overall Progress</h2>
          <div className="progress-stats">
            <div className="progress-stat">
              <span className="label">Total Attempts</span>
              <span className="value">{progress.totalAttempts}</span>
            </div>
            <div className="progress-stat">
              <span className="label">Average Score</span>
              <span className="value">{Math.round(progress.averageScore)}%</span>
            </div>
            <div className="progress-stat">
              <span className="label">Mastered Topics</span>
              <span className="value">{progress.masteredTopics || 0}</span>
            </div>
          </div>
        </Card>
      )}

      {/* Categories Grid */}
      <div className="categories-grid">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <Card
              key={category.id}
              className="category-card"
              padding="lg"
              hoverable
            >
              <div className="category-header">
                <div className="category-icon" style={{ background: category.color }}>
                  <Icon size={32} color="white" />
                </div>
                <Badge variant="primary">{category.topics} Topics</Badge>
              </div>

              <h3>{category.name}</h3>
              <p className="category-description">{category.description}</p>

              {/* Progress Bar */}
              <div className="progress-bar-wrapper">
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      background: category.color,
                      width: `${category.progress}%`,
                    }}
                  ></div>
                </div>
                <span className="progress-text">{Math.round(category.progress)}%</span>
              </div>

              <Button
                fullWidth
                variant="primary"
                onClick={() => navigate(`/aptitude/${category.id}`)}
                icon={ArrowRight}
              >
                Practice
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Tips Section */}
      <Card className="tips-section" padding="lg">
        <h2>💡 Pro Tips for Aptitude Success</h2>
        <div className="tips-grid">
          <div className="tip">
            <div className="tip-number">1</div>
            <h4>Start with Fundamentals</h4>
            <p>Begin with basic concepts before moving to advanced problems</p>
          </div>
          <div className="tip">
            <div className="tip-number">2</div>
            <h4>Time Management</h4>
            <p>Practice with time constraints to improve speed and accuracy</p>
          </div>
          <div className="tip">
            <div className="tip-number">3</div>
            <h4>Focus on Weak Areas</h4>
            <p>Identify and concentrate on topics where you struggle most</p>
          </div>
          <div className="tip">
            <div className="tip-number">4</div>
            <h4>Learn Shortcuts</h4>
            <p>Master shortcuts and tricks for faster problem-solving</p>
          </div>
          <div className="tip">
            <div className="tip-number">5</div>
            <h4>Practice Daily</h4>
            <p>Consistent daily practice yields better results than cramming</p>
          </div>
          <div className="tip">
            <div className="tip-number">6</div>
            <h4>Review Mistakes</h4>
            <p>Analyze incorrect answers to avoid repeating the same errors</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AptitudeHome;