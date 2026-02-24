import { useState } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { Download, BookOpen, FileText } from 'lucide-react';
import '../styles/pages/resources.css';

const Resources = () => {
  const resources = [
    {
      id: 1,
      title: 'Java Interview Questions',
      category: 'Programming',
      difficulty: 'Intermediate',
      pages: 45,
      downloads: 1250,
    },
    {
      id: 2,
      title: '100 JavaScript Questions',
      category: 'Programming',
      difficulty: 'Intermediate',
      pages: 38,
      downloads: 980,
    },
    {
      id: 3,
      title: 'DBMS Interview Guide',
      category: 'Databases',
      difficulty: 'Intermediate',
      pages: 52,
      downloads: 750,
    },
    {
      id: 4,
      title: 'Cracking the Coding Interview',
      category: 'DSA',
      difficulty: 'Advanced',
      pages: 189,
      downloads: 2100,
    },
    {
      id: 5,
      title: 'Node.js Interview Q&A',
      category: 'Backend',
      difficulty: 'Intermediate',
      pages: 42,
      downloads: 650,
    },
    {
      id: 6,
      title: 'SQL Cheat Sheet',
      category: 'Databases',
      difficulty: 'Beginner',
      pages: 8,
      downloads: 1890,
    },
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');

  const filtered =
    selectedCategory === 'all'
      ? resources
      : resources.filter((r) => r.category === selectedCategory);

  const categories = ['all', ...new Set(resources.map((r) => r.category))];

  return (
    <div className="resources-container">
      {/* Header */}
      <div className="resources-header">
        <h1>📚 Interview Resources</h1>
        <p>Comprehensive collection of study materials and guides</p>
      </div>

      {/* Filters */}
      <div className="resources-filters">
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={selectedCategory === cat ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory(cat)}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </Button>
        ))}
      </div>

      {/* Resources Grid */}
      <div className="resources-grid">
        {filtered.map((resource) => (
          <Card key={resource.id} className="resource-card" padding="lg">
            <div className="resource-header">
              <FileText className="resource-icon" size={24} />
              <Badge variant="primary">{resource.difficulty}</Badge>
            </div>

            <h3>{resource.title}</h3>
            <p className="resource-category">{resource.category}</p>

            <div className="resource-stats">
              <span>📄 {resource.pages} pages</span>
              <span>⬇️ {resource.downloads} downloads</span>
            </div>

            <Button
              fullWidth
              variant="primary"
              icon={Download}
              onClick={() => {
                /* Handle download */
              }}
            >
              Download PDF
            </Button>
          </Card>
        ))}
      </div>

      {/* Info Card */}
      <Card className="resources-info" padding="lg">
        <h2>📖 How to Use These Resources</h2>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-number">1</span>
            <h4>Download</h4>
            <p>Choose relevant materials based on your interview type</p>
          </div>
          <div className="info-item">
            <span className="info-number">2</span>
            <h4>Study</h4>
            <p>Follow the structure and go through all topics thoroughly</p>
          </div>
          <div className="info-item">
            <span className="info-number">3</span>
            <h4>Practice</h4>
            <p>Use the questions to practice and reinforce your learning</p>
          </div>
          <div className="info-item">
            <span className="info-number">4</span>
            <h4>Assess</h4>
            <p>Take mock interviews to evaluate your preparation level</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Resources;