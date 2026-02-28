import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ServerCrash, RotateCcw } from 'lucide-react';

const ServerError = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fafbfc] px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full text-center"
      >
        <div className="w-24 h-24 rounded-3xl bg-amber-50 text-amber-500 flex items-center justify-center mx-auto mb-8 shadow-sm">
          <ServerCrash size={48} />
        </div>
        <h1 className="text-4xl font-black text-dark-900 mb-4 font-display">System Error</h1>
        <p className="text-dark-400 mb-10 leading-relaxed">
          Our servers are experiencing a temporary hiccup. We are working to resolve it as quickly as possible. Please try again in a few minutes.
        </p>

        <button
          onClick={() => window.location.reload()}
          className="w-full gradient-btn flex items-center justify-center gap-2 py-4"
        >
          <RotateCcw size={18} /> Refresh Page
        </button>
      </motion.div>
    </div>
  );
};

export default ServerError;
