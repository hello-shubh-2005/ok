import { useState } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { BookOpen, Target, TrendingUp } from 'lucide-react';
import '../styles/pages/dream-company.css';

const DreamCompany = () => {
  const companies = [
    {
      id: 'accenture',
      name: 'Accenture',
      logo: '🏢',
      focus: 'Aptitude + Coding',
      difficulty: 'Easy',
      package: '3.5 LPA',
      prepTime: '5-6 days',
    },
    {
      id: 'tcs',
      name: 'TCS',
      logo: '🏢',
      focus: 'Aptitude + Verbal',
      difficulty: 'Hard',
      package: '3.2 LPA',
      prepTime: '6-8 days',
    },
    {
      id: 'infosys',
      name: 'Infosys',
      logo: '🏢',
      focus: 'Technical',
      difficulty: 'Medium',
      package: '3.8 LPA',
      prepTime: '5-7 days',
    },
    {
      id: 'wipro',
      name: 'Wipro',
      logo: '🏢',
      focus: 'Technical + Aptitude',
      difficulty: 'Easy',
      package: '3.3 LPA',
      prepTime: '5-6 days',
    },
  ];

  return (
    <div className="dream-company-container">
      <div className="page-header">
        <h1>Dream Company Station</h1>
        <p>Company-specific interview preparation</p>
      </div>

      <div className="companies-grid">
        {companies.map((company) => (
          <Card
            key={company.id}
            className="company-card"
            padding="lg"
            hoverable
          >
            <div className="company-logo">{company.logo}</div>
            <h3>{company.name}</h3>

            <div className="company-details">
              <span className="detail">
                <Target size={16} />
                {company.focus}
              </span>
              <span className="detail">
                <TrendingUp size={16} />
                {company.difficulty}
              </span>
            </div>

            <div className="company-stats">
              <div className="stat">
                <span className="label">Package</span>
                <span className="value">{company.package}</span>
              </div>
              <div className="stat">
                <span className="label">Prep Time</span>
                <span className="value">{company.prepTime}</span>
              </div>
            </div>

            <Button
              fullWidth
              variant="primary"
              icon={BookOpen}
            >
              Prepare
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DreamCompany;