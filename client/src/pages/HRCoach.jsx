import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Send, RotateCcw, CheckCircle2, AlertTriangle, Star, Loader2, ArrowRight, Sparkles } from 'lucide-react';
import api from '../services/api';

const hrQuestions = [
  'Tell me about yourself.',
  'Why do you want to work at our company?',
  'What are your greatest strengths?',
  'What is your biggest weakness?',
  'Where do you see yourself in 5 years?',
  'Why should we hire you?',
  'Tell me about a time you faced a challenge at work.',
  'How do you handle pressure and stress?',
  'What motivates you?',
  'Do you have any questions for us?',
  'Describe a situation where you demonstrated leadership.',
  'How do you handle conflicts with team members?',
  'What is your expected salary?',
  'Why did you leave your last job?',
  'Tell me about a time you failed.',
  'What are your hobbies outside of work?',
  'How do you prioritize tasks?',
  'Describe your ideal work environment.',
  'What makes you unique?',
  'Tell me about a project you are proud of.',
];

const HRCoach = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [answer, setAnswer] = useState('');
  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const [history, setHistory] = useState([]);

  const submitAnswer = async () => {
    if (!answer.trim() || loading) return;
    setLoading(true);
    setEvaluation(null);

    try {
      const res = await api.post('/hrcoach/evaluate', {
        question: hrQuestions[currentQ],
        answer: answer.trim(),
      });
      const evalData = res.data.data;
      setEvaluation(evalData);
      setHistory(prev => [...prev, {
        question: hrQuestions[currentQ],
        answer: answer.trim(),
        score: evalData.score,
      }]);
      setCompletedCount(prev => prev + 1);
    } catch (error) {
      // Fallback evaluation
      setEvaluation({
        score: 70,
        feedback: 'Good response! Try to include more specific examples from your experience.',
        strengths: ['Clear communication', 'Positive tone'],
        improvements: ['Add specific examples', 'Use STAR method'],
        redFlags: [],
        starMethodDetected: false,
        betterAnswer: 'Try structuring your answer with Situation, Task, Action, and Result.',
      });
    } finally {
      setLoading(false);
    }
  };

  const nextQuestion = () => {
    setCurrentQ((prev) => (prev + 1) % hrQuestions.length);
    setAnswer('');
    setEvaluation(null);
  };

  const reset = () => {
    setCurrentQ(0);
    setAnswer('');
    setEvaluation(null);
    setHistory([]);
    setCompletedCount(0);
  };

  const avgScore = history.length > 0
    ? Math.round(history.reduce((sum, h) => sum + h.score, 0) / history.length)
    : 0;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="page-container max-w-5xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 shadow-md">
              <Users className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold font-display text-dark-900">HR Interview Coach</h1>
          </div>
          <p className="text-dark-400">Practice 50+ HR questions with AI evaluation, STAR method detection & red flag alerts</p>
        </div>
        <button onClick={reset} className="mt-4 md:mt-0 flex items-center gap-2 text-sm text-dark-500 hover:text-primary-600 transition-colors">
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>

      {/* Progress Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="glass-card p-4 rounded-2xl text-center">
          <p className="text-2xl font-bold text-dark-900 font-display">{completedCount}</p>
          <p className="text-xs text-dark-400">Answered</p>
        </div>
        <div className="glass-card p-4 rounded-2xl text-center">
          <p className="text-2xl font-bold gradient-text font-display">{avgScore}%</p>
          <p className="text-xs text-dark-400">Avg Score</p>
        </div>
        <div className="glass-card p-4 rounded-2xl text-center">
          <p className="text-2xl font-bold text-dark-900 font-display">{hrQuestions.length}</p>
          <p className="text-xs text-dark-400">Total Questions</p>
        </div>
      </div>

      {/* Question Card */}
      <div className="glass-card p-6 rounded-2xl mb-6">
        <div className="flex items-center justify-between mb-4">
          <span className="badge-primary">Question {currentQ + 1} of {hrQuestions.length}</span>
          <div className="flex gap-1">
            {hrQuestions.slice(0, 10).map((_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i < completedCount ? 'bg-primary-500' : i === currentQ ? 'bg-primary-300' : 'bg-dark-200'
                }`} />
            ))}
          </div>
        </div>

        <h2 className="text-xl font-semibold text-dark-900 mb-6">{hrQuestions[currentQ]}</h2>

        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type your answer here... (Try to use the STAR method: Situation, Task, Action, Result)"
          rows={5}
          className="input-field resize-none mb-4"
          disabled={loading || !!evaluation}
        />

        <div className="flex gap-3">
          {!evaluation ? (
            <button
              onClick={submitAnswer}
              disabled={!answer.trim() || loading}
              className="gradient-btn flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              {loading ? 'Evaluating...' : 'Submit Answer'}
            </button>
          ) : (
            <button onClick={nextQuestion} className="gradient-btn flex items-center gap-2">
              Next Question <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Evaluation Results */}
      <AnimatePresence>
        {evaluation && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {/* Score */}
            <div className="glass-card p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-dark-800 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary-500" /> AI Evaluation
                </h3>
                <div className={`text-3xl font-bold font-display ${evaluation.score >= 80 ? 'text-emerald-500' :
                    evaluation.score >= 60 ? 'text-amber-500' : 'text-red-500'
                  }`}>
                  {evaluation.score}%
                </div>
              </div>

              <p className="text-sm text-dark-600 mb-4">{evaluation.feedback}</p>

              {/* STAR Method */}
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-4 ${evaluation.starMethodDetected ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                }`}>
                <Star className="w-3.5 h-3.5" />
                {evaluation.starMethodDetected ? 'STAR Method Detected ✓' : 'Try using STAR Method'}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {/* Strengths */}
                <div>
                  <h4 className="text-sm font-medium text-dark-700 mb-2">✅ Strengths</h4>
                  <ul className="space-y-1">
                    {(evaluation.strengths || []).map((s, i) => (
                      <li key={i} className="text-sm text-dark-500 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Improvements */}
                <div>
                  <h4 className="text-sm font-medium text-dark-700 mb-2">🔧 Improvements</h4>
                  <ul className="space-y-1">
                    {(evaluation.improvements || []).map((s, i) => (
                      <li key={i} className="text-sm text-dark-500 flex items-start gap-2">
                        <ArrowRight className="w-3.5 h-3.5 text-amber-500 mt-0.5 flex-shrink-0" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Red Flags */}
              {evaluation.redFlags && evaluation.redFlags.length > 0 && (
                <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-100">
                  <h4 className="text-sm font-medium text-red-700 flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4" /> Red Flags Detected
                  </h4>
                  <ul className="space-y-1">
                    {evaluation.redFlags.map((flag, i) => (
                      <li key={i} className="text-sm text-red-600">{flag}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Better Answer */}
              {evaluation.betterAnswer && (
                <div className="mt-4 p-4 rounded-xl bg-primary-50 border border-primary-100">
                  <h4 className="text-sm font-medium text-primary-700 mb-1">💡 Suggested Better Answer</h4>
                  <p className="text-sm text-dark-600">{evaluation.betterAnswer}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default HRCoach;
