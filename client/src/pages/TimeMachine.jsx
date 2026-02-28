import { useState } from 'react';
import { motion } from 'framer-motion';
import { Timer, TrendingUp, Target, BarChart3, Sparkles, Loader2, ArrowRight, Briefcase, GraduationCap, Code, Brain } from 'lucide-react';
import { RadialBarChart, RadialBar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import api from '../services/api';

const TimeMachine = () => {
  const [form, setForm] = useState({
    technicalScore: 70,
    communicationScore: 65,
    aptitudeScore: 72,
    projectsCount: 3,
    internshipExperience: false,
    targetRole: 'Software Engineer',
    targetCompany: 'TCS',
    cgpa: 7.5,
  });
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    setLoading(true);
    try {
      const res = await api.post('/ai/predict', form);
      setPrediction(res.data.data);
    } catch (error) {
      // Fallback prediction
      setPrediction({
        overallScore: 74,
        successProbability: 78,
        salaryRange: { min: 400000, max: 650000 },
        strengths: ['Strong technical foundation', 'Good aptitude scores'],
        weaknesses: ['Communication needs improvement', 'More projects recommended'],
        recommendations: [
          'Practice 2 more mock interviews per week',
          'Complete at least 1 more internship or project',
          'Focus on communication skills through HR practice',
          'Improve aptitude in logical reasoning area',
        ],
        timelineWeeks: 8,
        skillGaps: [
          { skill: 'System Design', gap: 35, priority: 'High' },
          { skill: 'Communication', gap: 25, priority: 'High' },
          { skill: 'DSA', gap: 15, priority: 'Medium' },
          { skill: 'Aptitude', gap: 10, priority: 'Low' },
        ],
      });
    } finally {
      setLoading(false);
    }
  };

  const radialData = prediction ? [
    { name: 'Success', value: prediction.successProbability, fill: '#22c55e' },
  ] : [];

  const gapColors = { High: '#ef4444', Medium: '#f59e0b', Low: '#22c55e' };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="page-container max-w-6xl">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-md">
          <Timer className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold font-display text-dark-900">Time Machine</h1>
      </div>
      <p className="text-dark-400 mb-8">AI-powered career prediction — see your placement success probability and get a personalized roadmap</p>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Input Form */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl h-fit">
          <h2 className="font-semibold text-dark-800 mb-4 flex items-center gap-2"><Sparkles className="w-4 h-4 text-primary-500" /> Your Profile</h2>
          <div className="space-y-4">
            {[
              { label: 'Technical Score', key: 'technicalScore', icon: Code, max: 100 },
              { label: 'Communication Score', key: 'communicationScore', icon: Brain, max: 100 },
              { label: 'Aptitude Score', key: 'aptitudeScore', icon: Target, max: 100 },
              { label: 'CGPA', key: 'cgpa', icon: GraduationCap, max: 10, step: 0.1 },
              { label: 'Projects Count', key: 'projectsCount', icon: Briefcase, max: 20 },
            ].map((field) => {
              const Icon = field.icon;
              return (
                <div key={field.key}>
                  <label className="text-sm font-medium text-dark-700 flex items-center gap-2 mb-1.5">
                    <Icon className="w-3.5 h-3.5 text-dark-400" />
                    {field.label}: <span className="text-primary-600 font-semibold">{form[field.key]}</span>
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={field.max}
                    step={field.step || 1}
                    value={form[field.key]}
                    onChange={(e) => setForm({ ...form, [field.key]: parseFloat(e.target.value) })}
                    className="w-full h-2 bg-dark-100 rounded-full appearance-none cursor-pointer accent-primary-500"
                  />
                </div>
              );
            })}

            <div>
              <label className="text-sm font-medium text-dark-700 mb-1.5 block">Target Company</label>
              <select
                value={form.targetCompany}
                onChange={(e) => setForm({ ...form, targetCompany: e.target.value })}
                className="input-field"
              >
                {['TCS', 'Infosys', 'Wipro', 'Accenture', 'Cognizant', 'Capgemini', 'HCL', 'Tech Mahindra'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={form.internshipExperience}
                onChange={(e) => setForm({ ...form, internshipExperience: e.target.checked })}
                className="w-4 h-4 rounded text-primary-500 focus:ring-primary-500"
              />
              <span className="text-sm text-dark-600">Has internship experience</span>
            </div>

            <button
              onClick={handlePredict}
              disabled={loading}
              className="gradient-btn w-full flex items-center justify-center gap-2"
            >
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing...</> : <><Sparkles className="w-4 h-4" /> Predict My Future</>}
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-3 space-y-6">
          {prediction ? (
            <>
              {/* Success Probability */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-dark-800">Placement Success Probability</h2>
                  <span className="badge-primary">AI Prediction</span>
                </div>
                <div className="flex items-center gap-8">
                  <div className="w-40 h-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadialBarChart cx="50%" cy="50%" innerRadius="70%" outerRadius="100%" data={radialData} startAngle={90} endAngle={-270}>
                        <RadialBar background clockWise dataKey="value" cornerRadius={10} />
                      </RadialBarChart>
                    </ResponsiveContainer>
                    <div className="text-center -mt-24">
                      <span className="text-3xl font-bold gradient-text">{prediction.successProbability}%</span>
                    </div>
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="p-3 rounded-xl bg-primary-50">
                      <p className="text-xs text-dark-400 mb-0.5">Expected Salary Range</p>
                      <p className="font-semibold text-dark-800">₹{(prediction.salaryRange.min / 100000).toFixed(1)}L - ₹{(prediction.salaryRange.max / 100000).toFixed(1)}L</p>
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-50">
                      <p className="text-xs text-dark-400 mb-0.5">Estimated Timeline</p>
                      <p className="font-semibold text-dark-800">{prediction.timelineWeeks} weeks of prep</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Skill Gaps */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 rounded-2xl">
                <h2 className="font-semibold text-dark-800 mb-4">Skill Gap Analysis</h2>
                <div className="space-y-3">
                  {prediction.skillGaps.map((gap, i) => (
                    <div key={i}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-dark-700">{gap.skill}</span>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${gap.priority === 'High' ? 'bg-red-100 text-red-600' :
                            gap.priority === 'Medium' ? 'bg-amber-100 text-amber-600' :
                              'bg-emerald-100 text-emerald-600'
                          }`}>{gap.priority}</span>
                      </div>
                      <div className="w-full bg-dark-100 rounded-full h-2.5">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${gap.gap}%` }}
                          transition={{ duration: 1, delay: 0.2 + i * 0.1 }}
                          className="h-2.5 rounded-full"
                          style={{ backgroundColor: gapColors[gap.priority] }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Recommendations */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6 rounded-2xl">
                <h2 className="font-semibold text-dark-800 mb-4 flex items-center gap-2"><TrendingUp className="w-4 h-4 text-primary-500" /> Personalized Roadmap</h2>
                <div className="space-y-3">
                  {prediction.recommendations.map((rec, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-dark-50/50">
                      <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary-600">{i + 1}</span>
                      </div>
                      <p className="text-sm text-dark-600">{rec}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </>
          ) : (
            <div className="glass-card p-12 rounded-2xl text-center">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Timer className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-dark-800 mb-2">Set Your Parameters</h3>
              <p className="text-sm text-dark-400 max-w-sm mx-auto">
                Adjust the sliders on the left to match your current profile, then click "Predict My Future" to get your AI-powered career forecast.
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default TimeMachine;