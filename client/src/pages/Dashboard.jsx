import { useState, useEffect } from 'react';
import { BarChart3, Video, BookOpen, TrendingUp } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import StatCard from '../components/dashboard/StatCard';
import StatsGrid from '../components/dashboard/StatsGrid';
import RecentActivity from '../components/dashboard/RecentActivity';
import UpcomingInterviews from '../components/dashboard/UpcomingInterviews';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalInterviews: 12,
    successRate: 85,
    practiceHours: 24,
    resume: 1,
  });

  const dashboardCards = [
    {
      icon: Video,
      title: 'Interviews',
      value: stats.totalInterviews,
      color: 'blue',
      action: '/interviews',
    },
    {
      icon: BookOpen,
      title: 'Practice Sessions',
      value: 24,
      color: 'purple',
      action: '/practice',
    },
    {
      icon: TrendingUp,
      title: 'Success Rate',
      value: `${stats.successRate}%`,
      color: 'green',
      action: '/analytics',
    },
    {
      icon: BarChart3,
      title: 'Resume',
      value: 1,
      color: 'orange',
      action: '/resume',
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-dark mb-2">Welcome Back! 👋</h1>
        <p className="text-gray-600">Track your progress and prepare for success</p>
      </div>

      {/* Stats Grid */}
      <StatsGrid cards={dashboardCards} />

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
        <div>
          <UpcomingInterviews />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;