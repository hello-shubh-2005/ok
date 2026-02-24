import { useNavigate } from 'react-router-dom';
import { Plus, Zap, Target } from 'lucide-react';
import '../../styles/quick-actions.css';

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      id: 'start-interview',
      title: 'Start Interview',
      description: 'Begin a new mock interview session',
      icon: Zap,
      color: '#10B981',
      onClick: () => navigate('/interviews/create'),
    },
    {
      id: 'practice-aptitude',
      title: 'Practice Aptitude',
      description: 'Solve aptitude questions and improve skills',
      icon: Target,
      color: '#34D399',
      onClick: () => navigate('/aptitude'),
    },
    {
      id: 'update-resume',
      title: 'Update Resume',
      description: 'Create or update your resume with AI help',
      icon: Plus,
      color: '#059669',
      onClick: () => navigate('/resume'),
    },
  ];

  return (
    <section className="quick-actions-container">
      <h2>Quick Actions</h2>
      <div className="quick-actions-grid">
        {actions.map((action) => {
          const IconComponent = action.icon;
          return (
            <button
              key={action.id}
              className="quick-action-btn"
              onClick={action.onClick}
              style={{ '--action-color': action.color }}
            >
              <div className="action-icon" style={{ backgroundColor: `${action.color}15` }}>
                <IconComponent size={24} color={action.color} />
              </div>
              <div className="action-text">
                <h3>{action.title}</h3>
                <p>{action.description}</p>
              </div>
              <div className="action-arrow">→</div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default QuickActions;