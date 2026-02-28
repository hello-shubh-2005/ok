import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Target, Brain, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

const Analytics = () => {
  const data = [
    { name: 'Week 1', score: 45 },
    { name: 'Week 2', score: 52 },
    { name: 'Week 3', score: 48 },
    { name: 'Week 4', score: 65 },
    { name: 'Week 5', score: 78 },
    { name: 'Week 6', score: 82 },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="page-container max-w-6xl">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary-500 to-indigo-600 shadow-md">
          <BarChart3 className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold font-display text-dark-900">Deep Analytics</h1>
      </div>
      <p className="text-dark-400 mb-8">Long-term tracking of your preparation growth and skill benchmarks</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { label: 'Overall Percentile', value: '88th', icon: Target, trend: '+5%' },
          { label: 'Avg Accuracy', value: '74%', icon: Brain, trend: '+12%' },
          { label: 'Prep Consistency', value: 'Gold', icon: TrendingUp, trend: 'Top 10%' }
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6 rounded-3xl">
            <div className="flex items-start justify-between mb-4">
              <div className="p-2 rounded-xl bg-dark-50 text-dark-400"><stat.icon size={20} /></div>
              <span className="text-[10px] font-bold px-2 py-1 rounded bg-emerald-50 text-emerald-600">{stat.trend}</span>
            </div>
            <p className="text-xs font-bold text-dark-400 uppercase tracking-widest">{stat.label}</p>
            <p className="text-3xl font-black text-dark-900 mt-1 font-display">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="glass-card p-8 rounded-[2rem] mb-8">
        <h3 className="font-bold text-dark-800 mb-8 flex items-center justify-between">
          Growth Projection
          <span className="text-sm font-medium text-dark-400">Past 6 Weeks</span>
        </h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Area type="monotone" dataKey="score" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
};

export default Analytics;