import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, Home, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fafbfc] px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full text-center"
      >
        <div className="w-24 h-24 rounded-3xl bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-8 shadow-sm">
          <AlertCircle size={48} />
        </div>
        <h1 className="text-6xl font-black text-dark-900 mb-4 font-display">404</h1>
        <h2 className="text-2xl font-bold text-dark-800 mb-4">Page Not Found</h2>
        <p className="text-dark-400 mb-10 leading-relaxed">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => navigate(-1)}
            className="flex-1 outline-btn flex items-center justify-center gap-2"
          >
            <ArrowLeft size={18} /> Go Back
          </button>
          <button
            onClick={() => navigate('/')}
            className="flex-1 gradient-btn flex items-center justify-center gap-2"
          >
            <Home size={18} /> Home
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;