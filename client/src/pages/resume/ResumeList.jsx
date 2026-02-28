import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FileText, Plus, Search, MoreVertical,
  Trash2, Copy, FileEdit, Sparkles,
  Layout, Target, Download, Clock
} from 'lucide-react';
import api from '../../services/api';
import { toast } from 'react-hot-toast';

const ResumeList = () => {
  const navigate = useNavigate();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const res = await api.get('/resume');
        setResumes(res.data.data || []);
      } catch (error) {
        console.error('Error fetching resumes:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchResumes();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this resume?')) return;
    try {
      await api.delete(`/resume/${id}`);
      setResumes(resumes.filter(r => r._id !== id));
      toast.success('Resume deleted successfully');
    } catch (error) {
      toast.error('Failed to delete resume');
    }
  };

  const filteredResumes = resumes.filter(r =>
    r.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.targetRole?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="page-container"
    >
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 shadow-md">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold font-display text-dark-900">AI Resume Builder</h1>
          </div>
          <p className="text-dark-400">Craft ATS-friendly resumes with real-time AI suggestions</p>
        </div>

        <button
          onClick={() => navigate('/resume/create')}
          className="gradient-btn flex items-center gap-2"
        >
          <Plus size={18} />
          <span>Create New Resume</span>
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        {[
          { label: 'Total Resumes', value: resumes.length, icon: FileText, color: 'text-indigo-500' },
          { label: 'Avg ATS Score', value: '78%', icon: Target, color: 'text-emerald-500' },
          { label: 'AI Suggestions', value: 'Active', icon: Sparkles, color: 'text-amber-500' }
        ].map((stat, i) => (
          <div key={i} className="glass-card p-5 rounded-2xl flex items-center gap-4">
            <div className={`p-3 rounded-xl bg-dark-50 ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-dark-400 uppercase">{stat.label}</p>
              <p className="text-xl font-bold text-dark-800">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400" size={18} />
          <input
            type="text"
            placeholder="Search by title or role..."
            className="input-field pl-11"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => <div key={i} className="skeleton h-48 rounded-2xl" />)}
        </div>
      ) : filteredResumes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResumes.map((resume) => (
            <motion.div
              key={resume._id}
              whileHover={{ y: -4 }}
              className="glass-card overflow-hidden group border border-dark-100/50"
            >
              <div className="h-32 bg-dark-50 flex items-center justify-center border-b border-dark-100/30 group-hover:bg-primary-50 transition-colors">
                <Layout className="text-dark-200 group-hover:text-primary-300 transition-colors" size={48} />
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-dark-800 truncate max-w-[180px]">{resume.title || 'Untitled Resume'}</h3>
                    <p className="text-xs text-dark-400 mt-1 flex items-center gap-1">
                      <Target size={12} /> {resume.targetRole || 'General Template'}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 bg-emerald-50 text-emerald-600 px-2 py-1 rounded-lg text-[10px] font-black">
                    ATS: {resume.atsScore || '--'}%
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-dark-100/50 pt-4">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-dark-400 uppercase">
                    <Clock size={12} /> {new Date(resume.updatedAt).toLocaleDateString()}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(`/resume/${resume._id}`)}
                      className="p-2 rounded-lg text-dark-400 hover:bg-primary-50 hover:text-primary-600 transition-all"
                      title="Edit"
                    >
                      <FileEdit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(resume._id)}
                      className="p-2 rounded-lg text-dark-400 hover:bg-red-50 hover:text-red-500 transition-all"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 glass-card rounded-3xl">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center mx-auto mb-4 border border-indigo-100">
            <FileText size={32} />
          </div>
          <h2 className="text-xl font-bold text-dark-800">No Resumes Found</h2>
          <p className="text-dark-400 mt-2 mb-8 max-w-sm mx-auto">
            You haven't created any resumes yet. Start building your professional profile with AI today.
          </p>
          <button
            onClick={() => navigate('/resume/create')}
            className="gradient-btn flex items-center gap-2 mx-auto"
          >
            <Plus size={18} /> Create Your First Resume
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default ResumeList;
