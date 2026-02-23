import { Calendar, Clock, CheckCircle } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

const RecentActivity = () => {
  const activities = [
    {
      id: 1,
      type: 'interview',
      title: 'Microsoft Interview Round 1',
      date: '2024-01-15',
      status: 'completed',
      score: 85,
    },
    {
      id: 2,
      type: 'practice',
      title: 'DSA Practice Session',
      date: '2024-01-14',
      status: 'completed',
      score: 92,
    },
    {
      id: 3,
      type: 'interview',
      title: 'Google Interview Preparation',
      date: '2024-01-13',
      status: 'in-progress',
    },
  ];

  return (
    <Card>
      <h2 className="text-xl font-bold text-dark mb-6">Recent Activity</h2>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-lg transition"
          >
            <CheckCircle className="text-green-500 flex-shrink-0" size={24} />
            <div className="flex-1">
              <h3 className="font-semibold text-dark">{activity.title}</h3>
              <p className="text-gray-500 text-sm flex items-center gap-2">
                <Calendar size={14} />
                {new Date(activity.date).toLocaleDateString()}
              </p>
            </div>
            <div className="text-right">
              {activity.score && (
                <p className="font-bold text-blue-600 text-lg">{activity.score}%</p>
              )}
              <Badge variant={activity.status === 'completed' ? 'success' : 'warning'} size="sm">
                {activity.status}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default RecentActivity;