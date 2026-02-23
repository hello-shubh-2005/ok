import { useState, useEffect } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Badge from '../../components/ui/Badge';
import api from '../../services/api';
import toast from 'react-hot-toast';

const InterviewList = () => {
  const [interviews, setInterviews] = useState([]);
  const [filteredInterviews, setFilteredInterviews] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchInterviews();
  }, []);

  useEffect(() => {
    filterInterviews();
  }, [searchTerm, filterStatus, interviews]);

  const fetchInterviews = async () => {
    try {
      setIsLoading(true);
      const response = await api.get('/interviews');
      setInterviews(response.data.data || []);
    } catch (error) {
      toast.error('Failed to fetch interviews');
    } finally {
      setIsLoading(false);
    }
  };

  const filterInterviews = () => {
    let filtered = interviews;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (interview) =>
          interview.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          interview.position?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = filtered.filter((interview) => interview.status === filterStatus);
    }

    setFilteredInterviews(filtered);
  };

  const getStatusVariant = (status) => {
    const variants = {
      scheduled: 'warning',
      completed: 'success',
      cancelled: 'danger',
    };
    return variants[status] || 'primary';
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark mb-2">My Interviews</h1>
          <p className="text-gray-600">Manage and track all your interviews</p>
        </div>
        <Link to="/interviews/create">
          <Button variant="primary" size="lg">
            <Plus size={20} />
            New Interview
          </Button>
        </Link>
      </div>

      {/* Search and Filter */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Input
          placeholder="Search by company or position..."
          icon={Search}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
        >
          <option value="all">All Status</option>
          <option value="scheduled">Scheduled</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Interviews Grid */}
      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-gray-500">Loading interviews...</p>
        </div>
      ) : filteredInterviews.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-gray-500 mb-4">No interviews found</p>
          <Link to="/interviews/create">
            <Button variant="primary">Create Your First Interview</Button>
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInterviews.map((interview) => (
            <Link key={interview._id} to={`/interviews/${interview._id}`}>
              <Card hover>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-dark">{interview.company}</h3>
                    <p className="text-gray-600 text-sm">{interview.position}</p>
                  </div>
                  <Badge variant={getStatusVariant(interview.status)} size="sm">
                    {interview.status}
                  </Badge>
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <p>📅 {new Date(interview.date).toLocaleDateString()}</p>
                  <p>⏰ {interview.time || 'Not scheduled'}</p>
                  <p>🎯 Difficulty: {interview.difficulty}</p>
                </div>

                {interview.score && (
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-sm text-gray-600">Score</p>
                    <p className="text-2xl font-bold text-blue-600">{interview.score}%</p>
                  </div>
                )}

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full mt-4"
                >
                  View Details
                </Button>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default InterviewList;