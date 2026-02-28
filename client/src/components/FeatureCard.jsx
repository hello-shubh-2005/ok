import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const FeatureCard = ({ icon: Icon, title, desc, path, delay = 0 }) => {
    const navigate = useNavigate();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            onClick={() => path && navigate(path)}
            className="p-8 bg-white rounded-3xl shadow-xl shadow-emerald-500/5 border border-gray-100/50 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-emerald-500/20 transition-all cursor-pointer group"
        >
            <div className="w-16 h-16 rounded-2xl bg-emerald-500 text-white flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-lg shadow-emerald-500/20">
                <Icon size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                {title}
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed font-medium">
                {desc}
            </p>
        </motion.div>
    );
};

export default FeatureCard;
