import { motion } from 'framer-motion';
import { User, Settings as SettingsIcon, Bell, Shield, CreditCard, ChevronRight } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';

const Profile = () => {
  const { user } = useAuthStore();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="page-container max-w-4xl">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary-500 to-emerald-600 shadow-md">
          <User className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold font-display text-dark-900">User Profile</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="glass-card p-6 flex flex-col items-center text-center rounded-3xl">
            <div className="w-24 h-24 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-3xl mb-4 border-4 border-white shadow-sm">
              {user?.name?.[0] || 'U'}
            </div>
            <h2 className="text-xl font-bold text-dark-800">{user?.name || 'User'}</h2>
            <p className="text-sm text-dark-400">{user?.email}</p>
            <div className="mt-6 w-full pt-6 border-t border-dark-50">
              <div className="flex justify-between items-center text-sm mb-3">
                <span className="text-dark-400">Account status</span>
                <span className="text-emerald-500 font-bold">Premium</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-dark-400">Total XP</span>
                <span className="text-primary-600 font-bold">1,240</span>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="glass-card p-6 rounded-3xl">
            <h3 className="font-bold text-dark-800 mb-6 flex items-center gap-2">
              <Shield size={18} className="text-primary-500" /> Account Security
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-dark-50">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white shadow-sm"><SettingsIcon size={16} /></div>
                  <div>
                    <p className="text-sm font-bold text-dark-800">Change Password</p>
                    <p className="text-xs text-dark-400">Update your account password</p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-dark-300" />
              </div>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-dark-50">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white shadow-sm"><Bell size={16} /></div>
                  <div>
                    <p className="text-sm font-bold text-dark-800">Notifications</p>
                    <p className="text-xs text-dark-400">Configure email and push alerts</p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-dark-300" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Profile;