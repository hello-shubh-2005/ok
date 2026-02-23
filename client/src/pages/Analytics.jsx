import { LineChart, BarChart3, TrendingUp, Target } from 'lucide-react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const Analytics = () => {
  const stats = [
    {
      icon: Target,
      label: 'Total Attempts',
      value: '45',
      change: '+12%',
      color: 'blue',
    },
    {
      icon: TrendingUp,
      label: 'Success Rate',
      value: '82%',
      change: '+5%',
      color: 'green',
    },
    {
      icon: BarChart3,
      label: 'Avg Score',
      value: '85',
      change: '+8%',
      color: 'purple',
    },
    {
      icon: LineChart,
      label: 'Study Hours',
      value: '24h',
      change: '+3h',
      color: 'orange',
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark mb-2">Analytics</h1>
        <p className="text-gray-600">Track your progress and performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
                <p className="text-3xl font-bold text-dark">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg bg-${stat.color}-100 text-${stat.color}-600`}>
                <stat.icon size={24} />
              </div>
            </div>
            <Badge variant="success" size="sm" className="mt-4">
              {stat.change}
            </Badge>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-bold text-dark mb-6">Performance Trend</h2>
          <div className="h-80 bg-gray-100 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">Chart will render here</p>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-bold text-dark mb-6">Category Breakdown</h2>
          <div className="h-80 bg-gray-100 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">Chart will render here</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;