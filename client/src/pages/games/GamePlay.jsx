import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Gamepad2, Trophy } from 'lucide-react';

const GamePlay = () => {
  const { gameId } = useParams();
  const navigate = useNavigate();

  return (
    <div className="page-container flex flex-col items-center justify-center min-h-[calc(100vh-120px)]">
      <button onClick={() => navigate('/games')} className="self-start mb-8 text-dark-400 hover:text-dark-800 flex items-center gap-2">
        <ArrowLeft size={20} /> Back to Arena
      </button>

      <div className="max-w-4xl w-full glass-card p-12 rounded-[2rem] text-center border-dashed">
        <div className="w-20 h-20 bg-primary-100 text-primary-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <Gamepad2 size={40} />
        </div>
        <h1 className="text-3xl font-black text-dark-900 mb-2 font-display capitalize">Playing {gameId?.replace('-', ' ')}</h1>
        <p className="text-dark-400 mb-12">Game instance initializing... Get ready!</p>

        <div className="w-full aspect-video bg-dark-900 rounded-3xl flex items-center justify-center text-white/20 font-black text-2xl uppercase tracking-[1em]">
          Game Engine Loading
        </div>
      </div>
    </div>
  );
};

export default GamePlay;
