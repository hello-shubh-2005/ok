import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MessageSquare, Plus, Search, Calendar,
  ChevronRight, Brain, Clock, ShieldCheck,
  Trophy, Star, Play
} from 'lucide-react';
import api from '../../services/api';

const InterviewList = () => {
  const navigate = useNavigate();
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        const res = await api.get('/interviews');
        setInterviews(res.data.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchInterviews();
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="page-container max-w-6xl">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary-500 to-emerald-600 shadow-md">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold font-display text-dark-900">Mock Interviews</h1>
          </div>
          <p className="text-dark-400">Review your past performance and start new AI-powered sessions</p>
        </div>

        <button
          onClick={() => navigate('/interviews/create')}
          className="gradient-btn flex items-center gap-2"
        >
          <Plus size={18} />
          <span>New Interview</span>
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : interviews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {interviews.map((interview) => (
            <div key={interview._id} className="glass-card-hover p-6 rounded-2xl flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <span className="badge-primary">{interview.type || 'Technical'}</span>
                <div className="text-right">
                  <p className="text-xs font-bold text-dark-400 uppercase tracking-widest">Score</p>
                  <p className="text-lg font-black text-primary-600">{interview.score?.overall || '--'}%</p>
                </div>
              </div>
              <h3 className="font-bold text-dark-800 text-lg mb-1">{interview.position}</h3>
              <p className="text-dark-400 text-xs flex items-center gap-1 mb-6">
                <Calendar size={12} /> {new Date(interview.createdAt).toLocaleDateString()}
              </p>

              <button
                onClick={() => navigate(`/interviews/${interview._id}/results`)}
                className="mt-auto w-full py-2.5 rounded-xl border border-dark-100 text-dark-600 font-bold text-sm hover:bg-dark-50 transition-all flex items-center justify-center gap-2"
              >
                View Report <ChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 glass-card rounded-3xl">
          <div className="w-16 h-16 rounded-2xl bg-primary-50 text-primary-500 flex items-center justify-center mx-auto mb-4 border border-primary-100">
            <Play size={32} />
          </div>
          <h2 className="text-xl font-bold text-dark-800">No Interviews Yet</h2>
          <p className="text-dark-400 mt-2 mb-8 max-w-sm mx-auto">
            You haven't taken any mock interviews. Start your first session to get AI-powered insights.
          </p>
          <button
            onClick={() => navigate('/interviews/create')}
            className="gradient-btn flex items-center gap-2 mx-auto"
          >
            <Plus size={18} /> Start First Session
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default InterviewList;