import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import {
  ArrowRight, Sparkles, MessageSquare, Brain, FileText, Target,
  Building2, Timer, BarChart3, Users, Award, Cpu, Shield,
  CheckCircle2, Star, ChevronDown, ChevronUp, Zap, Rocket,
  GraduationCap, TrendingUp, BookOpen, Globe
} from 'lucide-react';

// ─── Animated Counter ───
const AnimatedCounter = ({ value, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value);
      if (start === end) return;
      let duration = 2;
      let counter = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(counter);
      }, (duration * 1000) / end);
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
};

// ─── Hero Section ───
const Hero = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-primary-50 rounded-full blur-[120px] opacity-60 z-0"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-emerald-50 rounded-full blur-[100px] opacity-40 z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 mb-8"
          >
            <Zap size={16} className="text-primary-600 fill-primary-600" />
            <span className="text-xs font-black text-primary-700 uppercase tracking-widest">AI-Powered Career Launchpad</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black font-display text-dark-950 mb-6 leading-[1.1]"
          >
            Master Your Next <br />
            <span className="gradient-text">Big Opportunity</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-dark-500 mb-10 leading-relaxed max-w-2xl mx-auto"
          >
            The all-in-one platform for modern placement preparation.
            AI mock interviews, real-time coaching, and data-driven career roadmaps.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => navigate(isAuthenticated ? '/dashboard' : '/register')}
              className="gradient-btn w-full sm:w-auto flex items-center justify-center gap-2 group"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="outline-btn w-full sm:w-auto flex items-center justify-center gap-2">
              <Play size={18} /> Watch Demo
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-20 relative px-4"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#FDFDFF] via-transparent to-transparent z-10 h-full w-full bottom-0"></div>
            <div className="glass-card overflow-hidden shadow-2xl border-white/20 p-2 transform rotate-1">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200"
                alt="Dashboard Preview"
                className="rounded-2xl w-full shadow-lg"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ─── Stats Section ───
const Stats = () => {
  return (
    <section className="py-20 border-y border-dark-100 bg-white/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: Users, value: '50', suffix: 'K+', label: 'Active Students' },
            { icon: Building2, value: '200', suffix: '+', label: 'Tied-up Companies' },
            { icon: Award, value: '98', suffix: '%', label: 'Placement Rate' },
            { icon: Brain, value: '1', suffix: 'M+', label: 'AI Sessions' }
          ].map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary-50 text-primary-600 mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                <stat.icon size={24} />
              </div>
              <h3 className="text-3xl font-black text-dark-950 font-display">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-xs font-bold text-dark-400 uppercase tracking-widest mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── Features Grid ───
const Features = () => {
  const features = [
    {
      icon: MessageSquare,
      title: "AI Mock Interviews",
      desc: "Conduct real-time technical and HR interviews with AI that provides instant feedback on tone, sentiment, and accuracy.",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: FileText,
      title: "Neural Resume Builder",
      desc: "Build ATS-optimized resumes with AI keyword tracking and real-time score auditing tailored for top recruiters.",
      color: "bg-emerald-50 text-emerald-600"
    },
    {
      icon: Target,
      title: "Career Time Machine",
      desc: "Predict your placement success based on current skills and get a personalized roadmap to bridge the gap.",
      color: "bg-amber-50 text-amber-600"
    },
    {
      icon: Cpu,
      title: "Coding Arena",
      desc: "Interactive technical practice with integrated AI hints to help you master algorithms and system design.",
      color: "bg-indigo-50 text-indigo-600"
    },
    {
      icon: Shield,
      title: "Placement Tracker",
      desc: "Never miss a drive with real-time deadline alerts and eligibility verification for core companies.",
      color: "bg-purple-50 text-purple-600"
    },
    {
      icon: TrendingUp,
      title: "Deep Analytics",
      desc: "Visualize your growth with comprehensive metrics on aptitude, soft skills, and technical performance.",
      color: "bg-red-50 text-red-600"
    }
  ];

  return (
    <section id="features" className="py-24 bg-dark-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="badge-primary mb-4">Core Ecosystem</h2>
          <h2 className="text-4xl md:text-5xl font-black text-dark-950 font-display mb-6">Designed for Excellence</h2>
          <p className="text-dark-500 text-lg">Every tool you need to transition from student to professional, powered by state-of-the-art AI.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className="glass-card overflow-hidden p-8 group border-transparent hover:border-primary-200/50 transition-all cursor-default"
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-dark-900 mb-3 group-hover:text-primary-600 transition-colors">{feature.title}</h3>
              <p className="text-dark-500 text-sm leading-relaxed mb-6">{feature.desc}</p>
              <div className="flex items-center gap-2 text-xs font-bold text-dark-400 group-hover:text-primary-600 transition-colors uppercase tracking-widest">
                Learn More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── Playful Play icon ───
const Play = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className="text-primary-500"><path d="M8 5v14l11-7z" /></svg>
);

const Home = () => {
  return (
    <div className="bg-[#f8fafc] dark:bg-[#000c14] text-dark-900 dark:text-white transition-colors duration-500">
      <Hero />
      <Stats />
      <Features />

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[2.5rem] bg-dark-900 overflow-hidden p-12 md:p-20 text-center">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/20 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-600/10 rounded-full blur-[80px]"></div>

            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black text-white font-display mb-8">Ready to Secure Your <br /> Future?</h2>
              <p className="text-dark-300 text-lg max-w-2xl mx-auto mb-12">
                Join 50,000+ students already using PlacementAI to launch their careers at top global companies.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="gradient-btn group px-10 py-4">
                  Start Your Journey Now
                  <Rocket className="inline-block ml-2 w-5 h-5 group-hover:animate-bounce-soft" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="py-12 border-t border-dark-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-dark-400 font-medium">© 2026 PlacementAI Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
