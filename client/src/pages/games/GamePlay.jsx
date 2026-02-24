import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../services/api';
import '../../styles/pages/games.css';

const GamePlay = () => {
  const { gameId } = useParams();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGame = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/games/${gameId}`);
        setGame(res.data.data || null);
      } catch (err) {
        console.error('Failed to load game', err);
      } finally {
        setLoading(false);
      }
    };

    if (gameId) fetchGame();
  }, [gameId]);

  if (loading) return <div className="games-loading">Loading game...</div>;

  if (!game) return <div className="games-container">Game not found.</div>;

  return (
    <div className="games-container">
      <div className="games-header">
        <h1>{game.title || 'Game'}</h1>
        <p>{game.description}</p>
      </div>

      <div className="games-grid">
        <div className="game-play-area">
          <p>Game play UI for <strong>{game.title}</strong> goes here.</p>
        </div>
      </div>
    </div>
  );
};

export default GamePlay;
