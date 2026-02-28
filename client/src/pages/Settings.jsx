import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Bell, Shield, Moon, Globe, Trash2, ChevronRight } from 'lucide-react';

const Settings = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="page-container max-w-4xl">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-dark-700 to-dark-900 shadow-md">
          <SettingsIcon className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold font-display text-dark-900">Platform Settings</h1>
      </div>

      <div className="space-y-6">
        <div className="glass-card p-6 rounded-3xl">
          <h3 className="font-bold text-dark-800 mb-6 font-display">Preferences</h3>
          <div className="space-y-3">
            {[
              { label: 'Appearance', desc: 'Light, Dark, or System mode', icon: Moon },
              { label: 'Language', desc: 'English (US)', icon: Globe },
              { label: 'Push Notifications', desc: 'Immediate alerts for drive updates', icon: Bell }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-dark-50/50 hover:bg-dark-50 transition-colors cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 rounded-xl bg-white shadow-sm text-dark-400 group-hover:text-primary-500 transition-colors">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-dark-800">{item.label}</p>
                    <p className="text-xs text-dark-400">{item.desc}</p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-dark-300" />
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl border-red-50">
          <h3 className="font-bold text-red-600 mb-6 font-display">Danger Zone</h3>
          <button className="flex items-center gap-3 text-red-500 font-bold text-sm px-4 py-3 rounded-xl border border-red-100 bg-red-50/30 hover:bg-red-50 transition-all">
            <Trash2 size={16} /> Delete Account Permanently
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Settings;