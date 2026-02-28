import { motion } from 'framer-motion';
import {
  MessageSquare, FileText, Cpu, Users,
  Brain, Building2, Timer, Target,
  ArrowLeft, Bell, Search, Activity
} from 'lucide-react';
import { Link } from 'react-router-dom';
import FeatureCard from '../components/FeatureCard';
import ChatbotWidget from '../components/ChatbotWidget';
import { useAuthStore } from '../stores/authStore';

const features = [
  { icon: MessageSquare, title: 'AI Mock Interview', desc: 'Real-time practice sessions with instant AI analysis.', path: '/interviews' },
  { icon: FileText, title: 'Resume Builder', desc: 'ATS-optimized templates and smart keyword tracking.', path: '/resume' },
  { icon: Cpu, title: 'Technical Practice', desc: 'Master coding challenges and system design concepts.', path: '/analytics' },
  { icon: Users, title: 'HR Interview Coach', desc: 'Perfect your behavioral answers and body language.', path: '/hrcoach' },
  { icon: Brain, title: 'Aptitude Arena', desc: 'Logical, quantitative, and verbal reasoning modules.', path: '/aptitude' },
  { icon: Building2, title: 'Dream Company Prep', desc: 'Specific selection patterns for top global tech firms.', path: '/dream-company' },
  { icon: Timer, title: 'Time Machine Analytics', desc: 'Predict placement success and track skill growth.', path: '/time-machine' },
  { icon: Target, title: 'Placement Drive Tracker', desc: 'Real-time alerts for upcoming corporate hiring events.', path: '/placement-drives' }
];

const Dashboard = () => {
  const { user } = useAuthStore();
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f0fdf4] to-[#f8fafc] dark:from-[#001c18] dark:to-[#000c14] pb-20 overflow-x-hidden transition-colors duration-500">
      {/* Top Navigation / Header */}
      <header className="h-20 bg-white/70 dark:bg-[#000c14]/70 backdrop-blur-md border-b border-gray-100 dark:border-white/5 flex items-center justify-between px-8 sticky top-0 z-50 transition-colors duration-500">
        <div className="flex items-center gap-6">
          <Link to="/" className="p-2 rounded-xl bg-gray-100 dark:bg-white/5 text-gray-400 hover:text-emerald-500 hover:bg-emerald-50 transition-all">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-xl font-black text-gray-900 dark:text-white leading-none">Dashboard</h1>
            <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-black uppercase tracking-widest mt-1">Status: High Placement Stability</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 bg-gray-100 dark:bg-white/5 px-4 py-2 rounded-xl group border border-transparent focus-within:border-emerald-500/20 focus-within:bg-white dark:focus-within:bg-white/10 transition-all">
            <Search size={16} className="text-gray-400" />
            <input type="text" placeholder="Search modules..." className="bg-transparent text-sm focus:outline-none w-48 dark:text-white dark:placeholder-gray-500" />
          </div>
          <button className="p-2.5 rounded-xl bg-gray-100 dark:bg-white/5 text-gray-400 hover:text-emerald-500 transition-all relative">
            <Bell size={20} />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 border-2 border-white dark:border-[#000c14] rounded-full"></span>
          </button>
          <div className="flex items-center gap-3 pl-2 border-l border-gray-100 dark:border-white/5 ml-2">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-gray-900 dark:text-white leading-none">{user?.name || 'Jaydeep Dayadara'}</p>
              <p className="text-[10px] text-gray-400 font-black uppercase mt-1">Premium Student</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white font-black shadow-lg shadow-emerald-500/20">
              {user?.name?.[0] || 'JD'}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-8 pt-12 mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-10 rounded-[2.5rem] bg-emerald-500 relative overflow-hidden shadow-2xl shadow-emerald-500/20"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-400/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-black font-display text-white mb-4">
                Smart AI Placement Dashboard
              </h2>
              <p className="text-emerald-50 text-lg font-medium opacity-90 max-w-xl">
                Personalized insights and AI-powered tools — all in one place. Your dream career starts here.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
              <div className="p-6 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 text-center">
                <p className="text-3xl font-black text-white">87%</p>
                <p className="text-[10px] text-emerald-100 font-bold uppercase tracking-widest mt-1">Confidence Score</p>
              </div>
              <div className="p-6 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 text-center">
                <p className="text-3xl font-black text-white">24</p>
                <p className="text-[10px] text-emerald-100 font-bold uppercase tracking-widest mt-1">Mocks Done</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Feature Grid */}
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <FeatureCard
              key={i}
              {...feature}
              delay={0.1 + (i * 0.05)}
            />
          ))}
        </div>
      </div>

      {/* Floating Chatbot Widget */}
      <ChatbotWidget />
    </div>
  );
};

export default Dashboard;