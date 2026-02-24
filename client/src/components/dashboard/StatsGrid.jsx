import { TrendingUp, BookOpen, Trophy, Clock } from 'lucide-react';
import '../../styles/stats-grid.css';

const StatsGrid = ({ stats }) => {
  const statsCards = [
    {
      label: 'Interviews Completed',
      value: stats?.completedInterviews || 0,
      icon: Trophy,
      color: '#10B981',
      bgColor: '#D1FAE5',
      trend: '+5 this month',
    },
    {
      label: 'Average Score',
      value: `${stats?.averageInterviewScore || 0}%`,
      icon: TrendingUp,
      color: '#059669',
      bgColor: '#A7F3D0',
      trend: 'Improving',
    },
    {
      label: 'Practice Hours',
      value: Math.round(stats?.practiceHours || 0),
      icon: Clock,
      color: '#34D399',
      bgColor: '#ECFDF5',
      trend: '+2 this week',
    },
    {
      label: 'Concepts Mastered',
      value: stats?.skillsCount || 0,
      icon: BookOpen,
      color: '#10B981',
      bgColor: '#D1FAE5',
      trend: 'Keep it up!',
    },
  ];

  return (
    <section className="stats-grid-container">
      <div className="stats-grid">
        {statsCards.map((card, index) => {
          const IconComponent = card.icon;
          return (
            <div
              key={index}
              className="stat-card"
              style={{ '--card-color': card.color, '--card-bg': card.bgColor }}
            >
              <div className="stat-card-header">
                <div
                  className="stat-icon"
                  style={{ backgroundColor: card.bgColor }}
                >
                  <IconComponent size={24} color={card.color} />
                </div>
                <p className="stat-label">{card.label}</p>
              </div>

              <div className="stat-card-body">
                <h3 className="stat-value">{card.value}</h3>
                <p className="stat-trend">{card.trend}</p>
              </div>

              <div className="stat-card-footer">
                <div
                  className="progress-bar"
                  style={{
                    backgroundColor: card.bgColor,
                    '--progress': '65%',
                  }}
                >
                  <div className="progress-fill"></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default StatsGrid;