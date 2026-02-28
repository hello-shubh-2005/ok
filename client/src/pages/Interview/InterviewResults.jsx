import { useLocation, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2, AlertCircle, ArrowLeft, Download,
  Share2, Trophy, BarChart3, MessageSquare,
  ShieldCheck, TrendingUp, Sparkles, LayoutDashboard
} from 'lucide-react';
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip
} from 'recharts';

const InterviewResults = () => {
  const { interviewId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const results = location.state?.results || null;

  // Mock data if no state is provided (for direct navigation/testing)
  const data = results || {
    score: {
      overall: 82,
      technical: 85,
      communication: 78,
      confidence: 88,
      problemSolving: 75
    },
    feedback: "You demonstrated a strong understanding of core concepts. Your explanation of React state management was particularly impressive. However, try to be more concise in your behavioral answers.",
    strengths: ["Strong technical knowledge", "Confident delivery", "Good eye contact"],
    improvements: ["Conciseness in answers", "Better STAR method implementation", "Elaborating on edge cases"],
    transcript: []
  };

  const radarData = [
    { subject: 'Technical', A: data.score.technical, fullMark: 100 },
    { subject: 'Communication', A: data.score.communication, fullMark: 100 },
    { subject: 'Confidence', A: data.score.confidence, fullMark: 100 },
    { subject: 'Problem Solving', A: data.score.problemSolving, fullMark: 100 },
  ];

  const barData = [
    { name: 'Tech', score: data.score.technical },
    { name: 'Comm', score: data.score.communication },
    { name: 'Conf', score: data.score.confidence },
    { name: 'Logic', score: data.score.problemSolving },
  ];

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-500';
    if (score >= 60) return 'text-amber-500';
    return 'text-red-500';
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="page-container max-w-6xl"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/interviews')}
            className="p-2.5 rounded-xl hover:bg-dark-50 transition-colors text-dark-400"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold font-display text-dark-900">Analysis Completed</h1>
            <p className="text-dark-400">Detailed AI evaluation of your performance</p>
          </div>
        </div>

        <div className="flex gap-2 mt-4 md:mt-0">
          <button className="outline-btn !px-4 !py-2.5 text-sm flex items-center gap-2">
            <Download size={16} /> Export
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="gradient-btn !px-6 !py-2.5 text-sm flex items-center gap-2"
          >
            <LayoutDashboard size={16} /> My Dashboard
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Overall Score Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-1 glass-card p-8 flex flex-col items-center text-center justify-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Trophy size={120} />
          </div>

          <div className="relative mb-6">
            <div className="w-40 h-40 rounded-full border-[12px] border-dark-50 flex items-center justify-center">
              <span className={`text-5xl font-display font-black ${getScoreColor(data.score.overall)}`}>
                {data.score.overall}%
              </span>
            </div>
            <div className="absolute -bottom-2 -right-2 p-2 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl shadow-lg rotate-12">
              <Sparkles className="text-white w-5 h-5" />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-dark-900 mb-2">Excellent Performance!</h2>
          <p className="text-sm text-dark-400 max-w-[240px]">
            You have a high probability of clearing this round. Keep up the good work.
          </p>

          <div className="mt-8 w-full space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-dark-400 uppercase tracking-widest">
              <span>Performance vs Benchmark</span>
              <span className="text-emerald-500">+12% Higher</span>
            </div>
            <div className="h-2 w-full bg-dark-50 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${data.score.overall}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-emerald-400 to-primary-600"
              />
            </div>
          </div>
        </motion.div>

        {/* Breakdown Charts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 glass-card p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-primary-50 text-primary-600">
              <BarChart3 size={20} />
            </div>
            <h3 className="font-bold text-dark-800">Competency Breakdown</h3>
          </div>

          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748B', fontSize: 12, fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} axisLine={false} tick={false} />
                <Radar
                  name="Score"
                  dataKey="A"
                  stroke="#10B981"
                  fill="#10B981"
                  fillOpacity={0.15}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
            {barData.map((item, i) => (
              <div key={i} className="p-3 rounded-xl bg-dark-50 border border-dark-100/50">
                <p className="text-[10px] font-bold text-dark-400 uppercase mb-1">{item.name}</p>
                <p className="text-lg font-bold text-dark-800">{item.score}%</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Detailed Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* AI Narrative */}
          <div className="glass-card p-6 overflow-hidden relative">
            <div className="absolute -right-2 -top-2 opacity-5">
              <MessageSquare size={120} />
            </div>
            <h3 className="font-bold text-dark-800 mb-4 flex items-center gap-2">
              <Sparkles size={18} className="text-primary-500" /> AI Feedback Summary
            </h3>
            <p className="text-sm text-dark-600 leading-relaxed italic">
              "{data.feedback}"
            </p>
          </div>

          {/* S/W Lists */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6 border-emerald-100">
              <h4 className="text-sm font-bold text-emerald-700 mb-4 flex items-center gap-2">
                <CheckCircle2 size={16} /> Key Strengths
              </h4>
              <ul className="space-y-3">
                {data.strengths.map((s, i) => (
                  <li key={i} className="text-sm text-dark-600 flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-6 border-amber-100">
              <h4 className="text-sm font-bold text-amber-700 mb-4 flex items-center gap-2">
                <TrendingUp size={16} /> Growth Areas
              </h4>
              <ul className="space-y-3">
                {data.improvements.map((im, i) => (
                  <li key={i} className="text-sm text-dark-600 flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                    {im}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Recommendation Column */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-1 space-y-6"
        >
          <div className="p-6 rounded-3xl bg-gradient-to-br from-primary-600 to-emerald-700 text-white shadow-xl shadow-primary-600/10">
            <ShieldCheck size={32} className="mb-4 text-primary-200" />
            <h3 className="text-lg font-bold mb-2">Next Steps</h3>
            <p className="text-xs text-primary-100 leading-relaxed mb-6">
              Based on your problem-solving score, we recommend practicing these specific modules:
            </p>

            <ul className="space-y-3">
              {[
                { label: 'Advanced Data Structures', path: '/aptitude' },
                { label: 'System Design Basics', path: '/aptitude' },
                { label: 'STAR Method Workshop', path: '/hrcoach' }
              ].map((act, i) => (
                <button
                  key={i}
                  onClick={() => navigate(act.path)}
                  className="w-full flex items-center justify-between p-3 bg-white/10 hover:bg-white/20 rounded-xl text-left text-xs font-semibold transition-all group"
                >
                  <span>{act.label}</span>
                  <ArrowLeft size={14} className="rotate-180 group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </ul>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-sm font-bold text-dark-800 mb-4">Did you know?</h3>
            <p className="text-xs text-dark-500 leading-relaxed">
              Candidates who use AI mock interviews score 40% higher in actual placement rounds compared to those who don't.
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default InterviewResults;