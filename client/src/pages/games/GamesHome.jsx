import { motion } from 'framer-motion';
import { Gamepad2, Trophy, Users, Zap, Play } from 'lucide-react';

const GamesHome = () => {
  const games = [
    { id: 'memory-grid', name: 'Memory Grid', desc: 'Improve pattern recognition and focus.', icon: Zap, color: 'from-blue-500 to-cyan-500' },
    { id: 'speed-type', name: 'Speed Type', desc: 'Boost your typing speed and accuracy.', icon: Zap, color: 'from-purple-500 to-indigo-500' },
    { id: 'logic-path', name: 'Logic Path', desc: 'Solve complex spatial puzzles.', icon: Zap, color: 'from-emerald-500 to-teal-500' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="page-container max-w-6xl">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 shadow-md">
          <Gamepad2 className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold font-display text-dark-900">Placement Arena Games</h1>
      </div>
      <p className="text-dark-400 mb-8">Gamified brain exercises to sharpen your cognitive skills</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {games.map((game, i) => (
          <div key={i} className="glass-card p-6 rounded-3xl flex flex-col group cursor-pointer hover:border-primary-300 transition-all">
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${game.color} flex items-center justify-center text-white mb-6 shadow-lg shadow-indigo-500/10`}>
              <game.icon size={28} />
            </div>
            <h3 className="text-lg font-bold text-dark-800 mb-2">{game.name}</h3>
            <p className="text-sm text-dark-400 mb-8 flex-1">{game.desc}</p>
            <button className="w-full py-3 rounded-2xl bg-dark-50 text-dark-600 font-bold text-sm flex items-center justify-center gap-2 group-hover:bg-primary-600 group-hover:text-white group-hover:shadow-lg transition-all">
              Play Game <Play size={16} />
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default GamesHome;