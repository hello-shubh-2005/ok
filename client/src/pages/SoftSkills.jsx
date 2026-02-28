import { motion } from 'framer-motion';
import { Sparkles, MessageSquare, Mic, UserCheck, ShieldCheck, ChevronRight } from 'lucide-react';

const SoftSkills = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="page-container max-w-5xl">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 shadow-md">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold font-display text-dark-900">Soft Skills Lab</h1>
      </div>
      <p className="text-dark-400 mb-8">Refine your body language, tone, and behavioral response patterns</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {[
          { title: 'Confidence Booster', icon: UserCheck, desc: 'Analyze facial expressions and posture via AI camera tracking.' },
          { title: 'Tone Analysis', icon: Mic, desc: 'Real-time pitch and modulation feedback for verbal answers.' },
          { title: 'Body Language', icon: ShieldCheck, desc: 'AI-guided posture correction and eye-contact training.' },
          { title: 'Behavioral Prep', icon: MessageSquare, desc: 'AI practice for complex situational judgment tests.' }
        ].map((item, i) => (
          <div key={i} className="glass-card p-6 rounded-3xl flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600">
              <item.icon size={24} />
            </div>
            <div>
              <h3 className="font-bold text-dark-800 mb-1">{item.title}</h3>
              <p className="text-sm text-dark-400 mb-4">{item.desc}</p>
              <button className="text-xs font-bold text-primary-600 flex items-center gap-1">
                Start Lab <ChevronRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default SoftSkills;