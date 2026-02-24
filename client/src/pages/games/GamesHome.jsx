import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Gamepad2, Trophy, Zap, ArrowRight } from 'lucide-react';
import '../../styles/pages/games.css';

const GamesHome = () => {
  const navigate = useNavigate();
  const [games, setGames] = useState([]);
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [gamesRes, progressRes] = await Promise.all([
          api.get('/games'),
          api.get('/games/progress'),
        ]);

        setGames(gamesRes.data.data);
        setProgress(progressRes.data.data);
      } catch (error) {
        console.error('Error fetching games data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="games-container">
      {/* Header */}
      <div className="games-header">
        <div>
          <h1>Interactive Games</h1>
          <p>Learn interview skills through gamified challenges</p>
        </div>
        {progress && (
          <div className="games-stats">
            <div className="game-stat">
              <p className="stat-value">{progress.gamesPlayed}</p>
              <p className="stat-label">Games Played</p>
            </div>
            <div className="game-stat">
              <p className="stat-value">{progress.gamesCompleted}</p>
              <p className="stat-label">Completed</p>
            </div>
            <div className="game-stat">
              <p className="stat-value">{Math.round(progress.averageScore)}%</p>
              <p className="stat-label">Avg Score</p>
            </div>
          </div>
        )}
      </div>

      {/* Games Grid */}
      <div className="games-grid">
        {games.map((game) => (
          <Card
            key={game.id}
            className="game-card"
            padding="lg"
            hoverable
          >
            <div className="game-card-header">
              <div className="game-badge" style={{ background: game.color }}>
                {game.id.charAt(0).toUpperCase()}
              </div>
              <Badge variant="primary">{game.estimatedTime}</Badge>
            </div>

            <h3>{game.name}</h3>
            <p className="game-subtitle">{game.subtitle}</p>
            <p className="game-description">{game.description}</p>

            <div className="game-info">
              <span className="info-item">
                <Zap size={16} />
                {game.minScore}% min score
              </span>
              <span className="info-item">
                <Trophy size={16} />
                Skill Building
              </span>
            </div>

            <Button
              fullWidth
              variant="primary"
              onClick={() => navigate(`/games/${game.id}`)}
              icon={Gamepad2}
            >
              Play Now
            </Button>
          </Card>
        ))}
      </div>

      {/* Leaderboard */}
      <Card className="leaderboard-card" padding="lg">
        <h2>Leaderboard</h2>
        <div className="leaderboard-table">
          <div className="leaderboard-header">
            <span className="rank">Rank</span>
            <span className="name">Player</span>
            <span className="score">Best Score</span>
            <span className="games">Games</span>
          </div>
          {/* Leaderboard items would go here */}
          <p style={{ textAlign: 'center', color: 'var(--gray-500)' }}>
            Coming soon!
          </p>
        </div>
      </Card>

      {/* Tips */}
      <Card className="games-tips" padding="lg">
        <h2>🎮 Game Tips</h2>
        <ul className="tips-list">
          <li>Start with easier games to build confidence</li>
          <li>Focus on accuracy first, then speed</li>
          <li>Track your progress to identify improvements</li>
          <li>Challenge friends and compete on leaderboards</li>
          <li>Replay games to master different strategies</li>
        </ul>
      </Card>
    </div>
  );
};

export default GamesHome;