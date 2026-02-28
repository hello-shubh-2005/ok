import { motion } from 'framer-motion';
import {
  Target, Calendar, MapPin, Users,
  ExternalLink, Bell, CheckCircle2,
  Filter, Search, Clock, Briefcase
} from 'lucide-react';

const drives = [
  {
    id: 1, company: 'Wipro', role: 'Project Engineer',
    batch: '2025', date: 'Oct 25, 2024', status: 'upcoming',
    type: 'Off Campus', deadline: 'Oct 20, 2024', logo: 'W',
    salary: '3.5 - 6.5 LPA'
  },
  {
    id: 2, company: 'Cognizant', role: 'GenC Developer',
    batch: '2025', date: 'Oct 15, 2024', status: 'ongoing',
    type: 'On Campus', deadline: 'Oct 10, 2024', logo: 'C',
    salary: '4.0 - 5.5 LPA'
  },
  {
    id: 3, company: 'Capgemini', role: 'Analyst',
    batch: '2025', date: 'Nov 02, 2024', status: 'upcoming',
    type: 'Off Campus', deadline: 'Oct 28, 2024', logo: 'P',
    salary: '4.25 LPA'
  }
];

const PlacementDrives = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="page-container max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-red-500 to-pink-600 shadow-md">
              <Target className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold font-display text-dark-900">Placement Drive Tracker</h1>
          </div>
          <p className="text-dark-400">Never miss an opportunity with real-time deadline alerts and eligibility filters</p>
        </div>

        <button className="hidden md:flex items-center gap-2 p-3 rounded-xl bg-white border border-dark-100 text-dark-600 font-bold text-xs hover:bg-dark-50 transition-all">
          <Bell size={16} /> Get Alerts
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400" />
          <input placeholder="Search company or role..." className="input-field pl-11" />
        </div>
        <div className="flex gap-2">
          <button className="p-3 bg-white border border-dark-100 rounded-xl text-dark-600 hover:bg-dark-50">
            <Filter size={18} />
          </button>
          <button className="gradient-btn !py-2 !px-6 text-sm">Active Only</button>
        </div>
      </div>

      <div className="space-y-4">
        {drives.map((drive) => (
          <motion.div
            key={drive.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-6 flex flex-col md:flex-row items-center gap-6 group hover:shadow-lg transition-all"
          >
            <div className="flex items-center gap-4 flex-1">
              <div className="w-14 h-14 rounded-2xl bg-dark-50 flex items-center justify-center font-black text-dark-300 text-xl border border-dark-100 group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                {drive.logo}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-dark-800 text-lg">{drive.company}</h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${drive.status === 'ongoing' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
                    }`}>
                    {drive.status}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-y-1 gap-x-4">
                  <span className="text-xs text-dark-400 flex items-center gap-1"><Briefcase size={12} /> {drive.role}</span>
                  <span className="text-xs text-dark-400 flex items-center gap-1"><Users size={12} /> Batch of {drive.batch}</span>
                  <span className="text-xs text-emerald-600 font-bold">₹ {drive.salary}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-8 md:border-l md:pl-8 border-dark-100">
              <div>
                <p className="text-[10px] font-bold text-dark-400 uppercase tracking-widest mb-1">Drive Date</p>
                <p className="text-xs font-bold text-dark-800 flex items-center gap-2">
                  <Calendar size={12} className="text-primary-500" /> {drive.date}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-dark-400 uppercase tracking-widest mb-1">Reg. Deadline</p>
                <p className="text-xs font-bold text-red-500 flex items-center gap-2">
                  <Clock size={12} /> {drive.deadline}
                </p>
              </div>
              <button className="p-3.5 rounded-2xl bg-dark-50 hover:bg-primary-50 text-dark-400 hover:text-primary-600 transition-all">
                <ExternalLink size={20} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 p-8 rounded-3xl bg-indigo-50 border border-indigo-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-indigo-500">
            <Bell size={24} />
          </div>
          <div>
            <h3 className="font-bold text-indigo-900">Get Push Notifications</h3>
            <p className="text-sm text-indigo-600">Get notified the moment a new drive is announced for your batch.</p>
          </div>
        </div>
        <button className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all">
          Enable Alerts Now
        </button>
      </div>
    </motion.div>
  );
};

export default PlacementDrives;