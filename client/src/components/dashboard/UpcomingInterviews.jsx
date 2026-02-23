import { Calendar, Clock } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const UpcomingInterviews = () => {
  const interviews = [
    {
      id: 1,
      company: 'Amazon',
      role: 'Senior Developer',
      date: '2024-02-01',
      time: '10:00 AM',
    },
    {
      id: 2,
      company: 'Facebook',
      role: 'Full Stack Engineer',
      date: '2024-02-05',
      time: '2:00 PM',
    },
  ];

  return (
    <Card>
      <h2 className="text-xl font-bold text-dark mb-6">Upcoming Interviews</h2>
      <div className="space-y-4">
        {interviews.map((interview) => (
          <div key={interview.id} className="p-4 border border-gray-200 rounded-lg">
            <h3 className="font-semibold text-dark">{interview.company}</h3>
            <p className="text-sm text-gray-600">{interview.role}</p>
            <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {new Date(interview.date).toLocaleDateString()}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {interview.time}
              </span>
            </div>
            <Button size="sm" variant="outline" className="w-full mt-3">
              View Details
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default UpcomingInterviews;