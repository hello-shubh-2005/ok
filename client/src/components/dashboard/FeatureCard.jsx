import { useState } from 'react';
import { ChevronRight, Clock, TrendingUp } from 'lucide-react';
import '../../styles/feature-card.css';

const FeatureCard = ({ feature, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const IconComponent = feature.icon;

  return (
    <div
      className={`feature-card ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      style={{
        '--card-color': feature.color,
      }}
    >
      {/* Background Gradient */}
      <div className={`card-bg-gradient bg-gradient-${feature.gradient}`}></div>

      {/* Card Content */}
      <div className="card-content">
        {/* Icon Section */}
        <div className="card-icon-section">
          <div className="card-icon-wrapper" style={{ backgroundColor: `${feature.color}15` }}>
            <IconComponent
              size={32}
              color={feature.color}
              strokeWidth={1.5}
            />
          </div>
          {feature.badge && (
            <span className="card-badge" style={{ backgroundColor: feature.color }}>
              {feature.badge}
            </span>
          )}
        </div>

        {/* Text Section */}
        <div className="card-text-section">
          <h3 className="card-title">{feature.title}</h3>
          <p className="card-subtitle">{feature.subtitle}</p>
          <p className="card-description">{feature.description}</p>
        </div>

        {/* Footer */}
        <div className="card-footer">
          <span className="card-cta" style={{ color: feature.color }}>
            Explore
            <ChevronRight size={16} />
          </span>
        </div>
      </div>

      {/* Hover Effect Border */}
      <div className="card-border-effect"></div>
    </div>
  );
};

export default FeatureCard;