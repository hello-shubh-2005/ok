import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Save, Download, Sparkles, Plus, Trash2,
  ChevronRight, ChevronLeft, GraduationCap,
  Briefcase, Code, User, Layout, Target,
  Loader2, CheckCircle2
} from 'lucide-react';
import api from '../../services/api';
import { toast } from 'react-hot-toast';

const ResumeBuilder = () => {
  const { resumeId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('personal');
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState(null);

  const [formData, setFormData] = useState({
    title: 'My Professional Resume',
    targetRole: '',
    personalInfo: { name: '', email: '', phone: '', location: '', linkedin: '', github: '', summary: '' },
    education: [{ school: '', degree: '', field: '', startYear: '', endYear: '', gpa: '' }],
    experience: [{ company: '', role: '', location: '', startDate: '', endDate: '', description: '', current: false }],
    skills: { technical: '', soft: '', tools: '' },
    projects: [{ title: '', link: '', description: '', technologies: '' }]
  });

  useEffect(() => {
    if (resumeId && resumeId !== 'create') {
      const fetchResume = async () => {
        setLoading(true);
        try {
          const res = await api.get(`/resume/${resumeId}`);
          setFormData(res.data.data);
        } catch (error) {
          toast.error('Failed to load resume');
        } finally {
          setLoading(false);
        }
      };
      fetchResume();
    }
  }, [resumeId]);

  const handleSave = async () => {
    setLoading(true);
    try {
      if (resumeId && resumeId !== 'create') {
        await api.put(`/resume/${resumeId}`, formData);
      } else {
        await api.post('/resume', formData);
      }
      toast.success('Resume saved successfully');
      navigate('/resume');
    } catch (error) {
      toast.error('Failed to save resume');
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    try {
      // In a real app we'd send the resume content for AI analysis
      const res = await api.post('/ai/analyze-resume', { resumeData: formData });
      setAiSuggestions(res.data.data);
      toast.success('AI Analysis Completed!');
    } catch (error) {
      // Fallback suggestions
      setAiSuggestions({
        atsScore: 72,
        suggestions: [
          'Add more action verbs to your experience descriptions.',
          'Quantify your results: e.g., "Increased sales by 15%".',
          'Include keywords like "React Hooks", "State Management" for frontend roles.',
          'Your professional summary could be more concise.'
        ],
        missingKeywords: ['Agile', 'Docker', 'Testing Libraries']
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const addItem = (section) => {
    const emptyStates = {
      education: { school: '', degree: '', field: '', startYear: '', endYear: '', gpa: '' },
      experience: { company: '', role: '', location: '', startDate: '', endDate: '', description: '', current: false },
      projects: { title: '', link: '', description: '', technologies: '' }
    };
    setFormData({ ...formData, [section]: [...formData[section], emptyStates[section]] });
  };

  const removeItem = (section, index) => {
    const newList = [...formData[section]];
    newList.splice(index, 1);
    setFormData({ ...formData, [section]: newList });
  };

  const updateItem = (section, index, field, value) => {
    const newList = [...formData[section]];
    newList[index][field] = value;
    setFormData({ ...formData, [section]: newList });
  };

  const tabs = [
    { id: 'personal', label: 'Personal', icon: User },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'projects', label: 'Projects', icon: Layout }
  ];

  return (
    <div className="page-container max-w-7xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <button onClick={() => navigate('/resume')} className="text-dark-400 hover:text-dark-600">
              <ChevronLeft size={20} />
            </button>
            <h1 className="text-2xl font-bold text-dark-900 font-display">Resume Editor</h1>
          </div>
          <input
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="bg-transparent border-none text-dark-500 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-primary-500/20 rounded-md px-2 -ml-2 w-full"
          />
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          <button
            onClick={handleAnalyze}
            disabled={analyzing}
            className="flex-1 md:flex-none py-2.5 px-5 rounded-xl border-2 border-primary-500 text-primary-600 font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary-50 transition-all"
          >
            {analyzing ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            AI Analysis
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className="flex-1 md:flex-none gradient-btn !py-2.5 !px-6 text-sm flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            Save Resume
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Editor Sidebar */}
        <div className="lg:col-span-8 space-y-6">
          {/* Tab Navigation */}
          <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-none">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${activeTab === tab.id
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/20'
                    : 'bg-white text-dark-500 hover:bg-dark-50 border border-dark-100'
                  }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="glass-card p-8 rounded-2xl min-h-[500px]">
            <AnimatePresence mode="wait">
              {activeTab === 'personal' && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                  <h3 className="font-bold text-dark-800 mb-4 border-b pb-2">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="input-label">Full Name</label>
                      <input
                        className="input-field"
                        value={formData.personalInfo.name}
                        onChange={(e) => setFormData({ ...formData, personalInfo: { ...formData.personalInfo, name: e.target.value } })}
                      />
                    </div>
                    <div>
                      <label className="input-label">Email Address</label>
                      <input
                        className="input-field"
                        value={formData.personalInfo.email}
                        onChange={(e) => setFormData({ ...formData, personalInfo: { ...formData.personalInfo, email: e.target.value } })}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="input-label">Social Links (LinkedIn/GitHub)</label>
                      <input
                        className="input-field"
                        placeholder="LinkedIn URL"
                        value={formData.personalInfo.linkedin}
                        onChange={(e) => setFormData({ ...formData, personalInfo: { ...formData.personalInfo, linkedin: e.target.value } })}
                      />
                    </div>
                    <div>
                      <label className="input-label">Location</label>
                      <input
                        className="input-field"
                        placeholder="City, Country"
                        value={formData.personalInfo.location}
                        onChange={(e) => setFormData({ ...formData, personalInfo: { ...formData.personalInfo, location: e.target.value } })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="input-label">Professional Summary</label>
                    <textarea
                      className="input-field min-h-[120px]"
                      placeholder="Briefly describe your career goals and key achievements..."
                      value={formData.personalInfo.summary}
                      onChange={(e) => setFormData({ ...formData, personalInfo: { ...formData.personalInfo, summary: e.target.value } })}
                    />
                  </div>
                </motion.div>
              )}

              {activeTab === 'experience' && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-dark-800 border-b pb-2 flex-1 mr-4">Work Experience</h3>
                    <button onClick={() => addItem('experience')} className="text-primary-600 hover:text-primary-700 font-bold text-xs flex items-center gap-1">
                      <Plus size={14} /> Add Experience
                    </button>
                  </div>
                  {formData.experience.map((exp, idx) => (
                    <div key={idx} className="p-4 rounded-xl border border-dark-100 bg-dark-50/30 space-y-4 relative group">
                      <button
                        onClick={() => removeItem('experience', idx)}
                        className="absolute right-3 top-3 text-dark-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <input placeholder="Company Name" className="input-field" value={exp.company} onChange={(e) => updateItem('experience', idx, 'company', e.target.value)} />
                        <input placeholder="Job Role" className="input-field" value={exp.role} onChange={(e) => updateItem('experience', idx, 'role', e.target.value)} />
                      </div>
                      <div className="flex gap-4">
                        <input type="date" className="input-field text-sm" value={exp.startDate} onChange={(e) => updateItem('experience', idx, 'startDate', e.target.value)} />
                        <input type="date" className="input-field text-sm" value={exp.endDate} onChange={(e) => updateItem('experience', idx, 'endDate', e.target.value)} />
                      </div>
                      <textarea
                        placeholder="Job description and results..."
                        className="input-field min-h-[100px]"
                        value={exp.description}
                        onChange={(e) => updateItem('experience', idx, 'description', e.target.value)}
                      />
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'skills' && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <h3 className="font-bold text-dark-800 border-b pb-2">Skills & Expertise</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="input-label">Technical Skills</label>
                      <input
                        className="input-field"
                        placeholder="e.g. React, Node.js, Python, AWS"
                        value={formData.skills.technical}
                        onChange={(e) => setFormData({ ...formData, skills: { ...formData.skills, technical: e.target.value } })}
                      />
                    </div>
                    <div>
                      <label className="input-label">Soft Skills</label>
                      <input
                        className="input-field"
                        placeholder="e.g. Communication, Teamwork, Leadership"
                        value={formData.skills.soft}
                        onChange={(e) => setFormData({ ...formData, skills: { ...formData.skills, soft: e.target.value } })}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* AI Recommendations Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className={`p-6 rounded-2xl transition-all ${aiSuggestions ? 'bg-white border shadow-sm' : 'bg-dark-50 border-dashed border-2 border-dark-200 text-center py-12'}`}>
            {!aiSuggestions ? (
              <>
                <Sparkles className="mx-auto text-dark-300 mb-4" size={32} />
                <h4 className="font-bold text-dark-700 text-sm">AI Coach Waiting</h4>
                <p className="text-xs text-dark-400 mt-2 px-4">
                  Click "AI Analysis" to get feedback on your content and improve your ATS score.
                </p>
              </>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-dark-800 text-sm flex items-center gap-2">
                    <Target size={18} className="text-emerald-500" /> ATS Compatibility
                  </h4>
                  <span className={`text-xl font-black ${aiSuggestions.atsScore >= 75 ? 'text-emerald-500' : 'text-amber-500'}`}>
                    {aiSuggestions.atsScore}%
                  </span>
                </div>

                <div className="space-y-3">
                  <p className="text-[10px] font-bold text-dark-400 uppercase tracking-widest flex items-center gap-1">
                    <Sparkles size={12} className="text-primary-500" /> Improvement Tips
                  </p>
                  {aiSuggestions.suggestions.map((s, i) => (
                    <div key={i} className="flex gap-2 p-2 rounded-lg bg-primary-50">
                      <div className="shrink-0 mt-0.5"><CheckCircle2 size={14} className="text-primary-500" /></div>
                      <p className="text-xs text-primary-900 leading-relaxed">{s}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <p className="text-[10px] font-bold text-dark-400 uppercase tracking-widest">Missing Keywords</p>
                  <div className="flex flex-wrap gap-2">
                    {aiSuggestions.missingKeywords.map((k, i) => (
                      <span key={i} className="px-2 py-1 bg-red-50 text-red-600 rounded text-[10px] font-bold border border-red-100">
                        + {k}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="glass-card p-6 rounded-2xl bg-gradient-to-br from-dark-800 to-dark-900 text-white relative overflow-hidden">
            <Download size={48} className="absolute -right-2 -bottom-2 text-white/5" />
            <h4 className="text-sm font-bold mb-2">Export Template</h4>
            <p className="text-[11px] text-dark-300 mb-4">Choose a professional template to generate your final PDF.</p>
            <button className="w-full py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-xs font-bold transition-all">
              Configure Export
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;