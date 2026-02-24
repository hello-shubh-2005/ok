import { Calendar, CheckCircle, Zap } from 'lucide-react';
import '../../styles/recent-activity.css';

const RecentActivity = ({ user }) => {
  const activities = [
    {
      id: 1,
      type: 'interview',
      title: 'Completed Technical Interview',
      company: 'TCS Prep',
      score: 78,
      date: '2 hours ago',
      icon: Zap,
      color: '#10B981',
    },
    {
      id: 2,
      type: 'aptitude',
      title: 'Finished Quantitative Aptitude',
      topic: 'Number System',
      score: 85,
      date: '5 hours ago',
      icon: CheckCircle,
      color: '#34D399',
    },
    {
      id: 3,
      type: 'resume',
      title: 'Resume Analyzed',
      atsScore: 82,
      date: '1 day ago',
      icon: Calendar,
      color: '#059669',
    },
  ];

  return (
    <section className="recent-activity-container">
      <div className="activity-header">
        <h2>Recent Activity</h2>
        <a href="#" className="view-all">
          View All →
        </a>
      </div>

      <div className="activity-list">
        {activities.map((activity, index) => {
          const IconComponent = activity.icon;
          return (
            <div key={index} className="activity-item">
              <div
                className="activity-icon"
                style={{ backgroundColor: `${activity.color}20` }}
              >
                <IconComponent size={20} color={activity.color} />
              </div>

              <div className="activity-content">
                <div className="activity-main">
                  <h4>{activity.title}</h4>
                  <p className="activity-meta">
                    {activity.company || activity.topic || `ATS: ${activity.atsScore}%`}
                  </p>
                </div>

                <div className="activity-score">
                  {activity.score && (
                    <span className="score-badge" style={{ color: activity.color }}>
                      {activity.score}%
                    </span>
                  )}
                  <span className="activity-time">{activity.date}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default RecentActivity;