import { motion } from 'framer-motion';
import { BookOpen, FileVideo, Download, Link, Search, Filter } from 'lucide-react';

const Resources = () => {
  const categories = ['All', 'Videos', 'Cheat Sheets', 'Company PDF', 'HR Tips'];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="page-container max-w-6xl">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 shadow-md">
          <BookOpen className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold font-display text-dark-900">Resource Library</h1>
      </div>
      <p className="text-dark-400 mb-8">Curated collection of guidebooks, video series, and interview cheat sheets</p>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400" />
          <input placeholder="Search resources..." className="input-field pl-11" />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat, i) => (
            <button key={i} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${i === 0 ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/20' : 'bg-white text-dark-500 hover:bg-dark-50 border border-dark-100'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: 'DSA Master Sheet 2024', type: 'PDF', icon: Download, color: 'text-red-500' },
          { title: 'Top 50 HR Questions', type: 'Cheat Sheet', icon: FileVideo, color: 'text-amber-500' },
          { title: 'System Design Basics', type: 'Video Course', icon: Link, color: 'text-blue-500' },
          { title: 'TCS NQT Preparation Guide', type: 'PDF', icon: Download, color: 'text-red-500' },
          { title: 'Behavioral Prep Workbook', type: 'Doc', icon: BookOpen, color: 'text-emerald-500' },
          { title: 'Resume Keywords Mastery', type: 'PDF', icon: Download, color: 'text-red-500' }
        ].map((item, i) => (
          <div key={i} className="glass-card p-5 rounded-2xl flex items-center gap-4 group cursor-pointer hover:border-primary-300 transition-all">
            <div className={`p-4 rounded-xl bg-dark-50 ${item.color} group-hover:bg-white transition-colors`}>
              <item.icon size={24} />
            </div>
            <div>
              <h3 className="font-bold text-dark-800 text-sm group-hover:text-primary-600 transition-colors">{item.title}</h3>
              <p className="text-[10px] font-bold text-dark-400 uppercase tracking-widest mt-1">{item.type}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Resources;