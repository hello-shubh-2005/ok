import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MessageSquare, Building2, Briefcase, Zap,
  ChevronRight, Brain, Clock, ShieldCheck,
  Star, Code, Cpu
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import useSocket from '../../hooks/useSocket';

const CreateInterview = () => {
  const navigate = useNavigate();
  const { emit } = useSocket();
  const [form, setForm] = useState({
    interviewType: 'technical',
    company: '',
    position: '',
    difficulty: 'medium',
  });
  const [loading, setLoading] = useState(false);

  const interviewTypes = [
    { id: 'technical', label: 'Technical Interview', icon: Code, desc: 'Focuses on DSA, coding, and core engineering concepts.' },
    { id: 'hr', label: 'HR Interview', icon: Brain, desc: 'Behavioral questions, culture fit, and soft skills.' },
    { id: 'managerial', label: 'Managerial Round', icon: Briefcase, desc: 'Project management, leadership, and situation-based questions.' },
    { id: 'full-mock', label: 'Full Mock Round', icon: Cpu, desc: 'A comprehensive round covering both tech and HR aspects.' },
  ];

  const handleStart = () => {
    if (!form.position) {
      return toast.error('Please enter the position you are interviewing for');
    }
    setLoading(true);

    // We emit to start the interview via socket
    emit('interview:start', form);

    // Navigate to interview session after a short delay
    // The actual interview ID will be managed via socket/store transition
    // But for now, we navigate to a skeleton session
    setTimeout(() => {
      navigate('/interviews/session-live', { state: { ...form } });
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="page-container max-w-4xl"
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-md">
          <MessageSquare className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold font-display text-dark-900">Setup Your AI Mock Interview</h1>
      </div>
      <p className="text-dark-400 mb-8">Customize your session to get personal questions matched to your dream role</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Config */}
        <div className="md:col-span-2 space-y-6">
          {/* Type Selection */}
          <div className="space-y-3">
            <label className="text-sm font-semibold text-dark-700">Interview Type</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {interviewTypes.map((type) => {
                const Icon = type.icon;
                const isActive = form.interviewType === type.id;
                return (
                  <button
                    key={type.id}
                    onClick={() => setForm({ ...form, interviewType: type.id })}
                    className={`flex items-start gap-3 p-4 rounded-2xl text-left border-2 transition-all ${isActive
                        ? 'border-primary-500 bg-primary-50 ring-4 ring-primary-500/10'
                        : 'border-dark-100 bg-white hover:border-primary-200'
                      }`}
                  >
                    <div className={`p-2 rounded-lg ${isActive ? 'bg-primary-500 text-white' : 'bg-dark-50 text-dark-400'}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className={`font-semibold text-sm ${isActive ? 'text-primary-700' : 'text-dark-700'}`}>{type.label}</p>
                      <p className="text-xs text-dark-400 mt-0.5 mt-1">{type.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Details */}
          <div className="glass-card p-6 rounded-2xl space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-dark-700 mb-1.5 block">Position / Role</label>
                <div className="relative">
                  <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
                  <input
                    type="text"
                    placeholder="e.g. Frontend Engineer"
                    className="input-field pl-10"
                    value={form.position}
                    onChange={(e) => setForm({ ...form, position: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-dark-700 mb-1.5 block">Target Company (Optional)</label>
                <div className="relative">
                  <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
                  <input
                    type="text"
                    placeholder="e.g. Google, TCS"
                    className="input-field pl-10"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-dark-700 mb-1.5 block">Difficulty Level</label>
              <div className="flex gap-2">
                {['easy', 'medium', 'hard'].map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setForm({ ...form, difficulty: lvl })}
                    className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium border transition-all ${form.difficulty === lvl
                        ? 'bg-primary-500 border-primary-500 text-white shadow-md'
                        : 'border-dark-100 bg-white text-dark-500 hover:bg-dark-50'
                      }`}
                  >
                    {lvl.charAt(0).toUpperCase() + lvl.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 border border-amber-100 flex gap-3">
            <ShieldCheck className="w-5 h-5 text-amber-500 shrink-0" />
            <p className="text-xs text-amber-700 leading-relaxed">
              Your session will be analyzed in real-time. Make sure you are in a quiet environment
              and have a stable internet connection for the best experience.
            </p>
          </div>
        </div>

        {/* Right Column: Preview/Actions */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-2xl">
            <h2 className="font-semibold text-dark-800 mb-4">Session Includes</h2>
            <ul className="space-y-3">
              {[
                { label: '5-7 Key Questions', icon: Star },
                { label: 'Real-time AI Feedback', icon: Zap },
                { label: 'Detailed Performance Score', icon: TrendingUp },
                { label: 'Personalized Roadmap', icon: Clock }
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-dark-600">
                  <item.icon className="w-4 h-4 text-primary-500" />
                  {item.label}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <button
                onClick={handleStart}
                disabled={loading}
                className="gradient-btn w-full py-4 flex items-center justify-center gap-2"
              >
                {loading ? 'Preparing Session...' : 'Start Interview Now'}
                {!loading && <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-dark-800 to-dark-900 text-white overflow-hidden relative">
            <Sparkles className="absolute -right-4 -top-4 w-24 h-24 text-white/5" />
            <p className="text-xs text-primary-400 font-bold uppercase tracking-wider mb-2">Pro Tip</p>
            <p className="text-sm text-dark-200 leading-relaxed">
              "Be specific with your project experiences. The AI loves data-driven results like 'Reduced latency by 40%'."
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Helper for Missing Icon
const TrendingUp = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
);

export default CreateInterview;