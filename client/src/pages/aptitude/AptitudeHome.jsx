import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, TrendingUp, Target, Calculator, Puzzle, BookOpen, ArrowRight, BarChart3 } from 'lucide-react';

const categories = [
  { id: 'quantitative', name: 'Quantitative Aptitude', desc: 'Number series, percentages, profit & loss, time & work', icon: Calculator, questions: 200, color: 'from-blue-400 to-indigo-500', progress: 45 },
  { id: 'logical', name: 'Logical Reasoning', desc: 'Patterns, puzzles, seating arrangement, blood relations', icon: Puzzle, questions: 180, color: 'from-purple-400 to-violet-500', progress: 62 },
  { id: 'verbal', name: 'Verbal Ability', desc: 'Reading comprehension, grammar, sentence correction', icon: BookOpen, questions: 150, color: 'from-emerald-400 to-green-500', progress: 38 },
  { id: 'data-interpretation', name: 'Data Interpretation', desc: 'Charts, graphs, tables, data sufficiency', icon: BarChart3, questions: 120, color: 'from-amber-400 to-orange-500', progress: 30 },
];

const AptitudeHome = () => {
  const navigate = useNavigate();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="page-container">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-md">
          <Brain className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold font-display text-dark-900">Aptitude Arena</h1>
      </div>
      <p className="text-dark-400 mb-8">Master quantitative, logical, and verbal skills with 1000+ curated questions and real-time analytics</p>

      {/* Overall Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Questions', value: '650+', icon: Target },
          { label: 'Completed', value: '127', icon: TrendingUp },
          { label: 'Accuracy', value: '73%', icon: Brain },
          { label: 'Streak', value: '5 days', icon: '🔥' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-4 rounded-2xl text-center"
          >
            <p className="text-2xl font-bold text-dark-900 font-display">{stat.value}</p>
            <p className="text-xs text-dark-400 mt-0.5">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Categories */}
      <h2 className="text-lg font-semibold text-dark-800 mb-4">Choose a Category</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat, i) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 + i * 0.1 }}
              className="glass-card-hover p-6 rounded-2xl cursor-pointer"
              onClick={() => navigate(`/aptitude/${cat.id}`)}
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center shadow-md flex-shrink-0`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-dark-800 mb-1">{cat.name}</h3>
                  <p className="text-sm text-dark-400 mb-3">{cat.desc}</p>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-dark-400">{cat.questions} questions</span>
                    <span className="text-xs font-semibold text-primary-600">{cat.progress}%</span>
                  </div>
                  <div className="w-full bg-dark-100 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${cat.progress}%` }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className={`h-2 rounded-full bg-gradient-to-r ${cat.color}`}
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end mt-4">
                <span className="text-sm font-medium text-primary-600 flex items-center gap-1">
                  Start Practice <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default AptitudeHome;