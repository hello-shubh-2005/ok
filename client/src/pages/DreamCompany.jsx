import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2, Search, Target, Users, Layout,
  ChevronRight, Brain, Briefcase, Sparkles,
  ArrowUpRight, Star, Globe, Shield
} from 'lucide-react';

const companies = [
  {
    id: 1, name: 'TCS', full: 'Tata Consultancy Services',
    logo: 'bg-blue-600', color: 'primary',
    rounds: ['Aptitude (NQT)', 'Technical Round', 'Management Round', 'HR Round'],
    difficulty: 'Medium', salary: '3.6 - 7.2 LPA',
    hiringRate: 'High', description: 'Major service player with bulk hiring via NQT.',
    tags: ['Mass Recruiter', 'Service Based']
  },
  {
    id: 2, name: 'Infosys', full: 'Infosys Limited',
    logo: 'bg-sky-500', color: 'blue',
    rounds: ['Reasoning Ability', 'Technical Test', 'Tech + HR Combined'],
    difficulty: 'Medium', salary: '3.6 - 9 LPA',
    hiringRate: 'Regular', description: 'Focuses on logical reasoning and core fundamentals.',
    tags: ['Service Based', 'Innovation Hub']
  },
  {
    id: 3, name: 'Accenture', full: 'Accenture Strategy & Consulting',
    logo: 'bg-purple-600', color: 'accent',
    rounds: ['Cognitive Assessment', 'Coding Assessment', 'Interview'],
    difficulty: 'Medium-High', salary: '4.5 - 12 LPA',
    hiringRate: 'Moderate', description: 'Uses advanced assessment patterns for strategy roles.',
    tags: ['Consulting', 'Tech Services']
  },
  {
    id: 4, name: 'Google', full: 'Google LLC',
    logo: 'bg-red-500', color: 'danger',
    rounds: ['Phone Screening', 'Coding (3-4 Rounds)', 'Googleyness Round'],
    difficulty: 'Very High', salary: '15 - 45+ LPA',
    hiringRate: 'Selective', description: 'Elite hiring focusing on algorithms and problem solving.',
    tags: ['Product Based', 'Big Tech']
  }
];

const DreamCompany = () => {
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');

  const filtered = companies.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.full.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="page-container max-w-6xl">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-md">
          <Building2 className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold font-display text-dark-900">Dream Company Station</h1>
      </div>
      <p className="text-dark-400 mb-8">Access company-specific patterns, selection rounds, and custom roadmaps</p>

      <div className="relative max-w-md mb-8">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400" size={18} />
        <input
          placeholder="Search by company name..."
          className="input-field pl-11"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* List */}
        <div className="lg:col-span-1 space-y-4">
          {filtered.map((company) => (
            <motion.div
              key={company.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelected(company)}
              className={`p-4 rounded-2xl cursor-pointer border-2 transition-all ${selected?.id === company.id
                ? 'border-primary-500 bg-primary-50'
                : 'border-white bg-white shadow-sm hover:border-primary-200'
                }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${company.logo} flex items-center justify-center text-white font-black text-xs`}>
                  {company.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-dark-800 truncate">{company.name}</h3>
                  <p className="text-xs text-dark-400 truncate">{company.hiringRate} Hiring</p>
                </div>
                <ChevronRight size={16} className="text-dark-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Details View */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-card p-8 rounded-3xl h-full"
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 rounded-2xl ${selected.logo} flex items-center justify-center text-white font-black text-2xl`}>
                      {selected.name[0]}
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-dark-900 leading-none">{selected.name}</h2>
                      <p className="text-sm text-dark-400 mt-2">{selected.full}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="badge-primary mb-1">Elite Partner</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} className="fill-amber-400 text-amber-400" />)}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-dark-500 leading-relaxed mb-8">
                  {selected.description}
                </p>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="p-4 rounded-2xl bg-dark-50 text-center">
                    <p className="text-[10px] font-bold text-dark-400 uppercase tracking-widest mb-1">Difficulty</p>
                    <p className="text-sm font-bold text-dark-800">{selected.difficulty}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-dark-50 text-center">
                    <p className="text-[10px] font-bold text-dark-400 uppercase tracking-widest mb-1">Est. Salary</p>
                    <p className="text-sm font-bold text-dark-800">{selected.salary}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-dark-50 text-center">
                    <p className="text-[10px] font-bold text-dark-400 uppercase tracking-widest mb-1">Hiring Status</p>
                    <p className="text-sm font-bold text-emerald-600">Active</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="font-bold text-dark-800 flex items-center gap-2">
                    <Layout size={18} className="text-primary-500" /> Selection Rounds
                  </h4>
                  <div className="relative pl-6 space-y-6 after:content-[''] after:absolute after:left-[7px] after:top-2 after:bottom-2 after:w-0.5 after:bg-primary-100">
                    {selected.rounds.map((round, i) => (
                      <div key={i} className="relative">
                        <div className="absolute -left-[23px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-primary-500 z-10" />
                        <h5 className="font-bold text-sm text-dark-800">{round}</h5>
                        <p className="text-xs text-dark-400 mt-1">Typical duration: 45 - 60 mins</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-12 flex gap-3">
                  <button className="gradient-btn flex-1 py-4 flex items-center justify-center gap-2">
                    <Brain size={18} /> Specific Mock Session
                  </button>
                  <button className="outline-btn flex-1 py-4 flex items-center justify-center gap-2">
                    <Globe size={18} /> Official Careers
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center glass-card border-dashed p-10 text-center text-dark-400">
                <div className="p-6 rounded-full bg-dark-50 mb-4 animate-bounce-soft">
                  <Sparkles size={48} className="text-primary-300" />
                </div>
                <h3 className="text-lg font-bold text-dark-600">Explore Companies</h3>
                <p className="text-sm max-w-xs mt-2">
                  Select a company from the list to see their selection criteria and start targeted preparation.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default DreamCompany;