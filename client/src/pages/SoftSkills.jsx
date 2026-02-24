import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { Award, Play, CheckCircle } from 'lucide-react';
import '../styles/pages/soft-skills.css';

const SoftSkills = () => {
  const navigate = useNavigate();
  const [skills, setSkills] = useState([]);
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [skillsRes, progressRes] = await Promise.all([
          api.get('/softskills'),
          api.get('/softskills/progress'),
        ]);
        setSkills(skillsRes.data.data);
        setProgress(progressRes.data.data);
      } catch (error) {
        console.error('Error fetching soft skills:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="soft-skills-container">
      <div className="soft-skills-header">
        <h1>Soft Skills Training</h1>
        <p>Develop essential interpersonal and communication abilities</p>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => (
          <Card
            key={skill.id}
            className="skill-card"
            padding="lg"
            hoverable
          >
            <div className="skill-header">
              <div className="skill-icon" style={{ background: skill.color }}>
                <Award size={32} color="white" />
              </div>
              <Badge variant="primary">{skill.topicsCount} Topics</Badge>
            </div>

            <h3>{skill.name}</h3>
            <p className="skill-description">{skill.description}</p>

            <div className="skill-stats">
              <span>📹 {skill.videosCount} videos</span>
              <span>❓ {skill.quizCount} questions</span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  background: skill.color,
                  width: `${progress?.skillProgress?.[skill.id]?.averageScore || 0}%`,
                }}
              ></div>
            </div>

            <Button
              fullWidth
              variant="primary"
              icon={Play}
              onClick={() => navigate(`/softskills/${skill.id}`)}
            >
              Start Learning
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SoftSkills;