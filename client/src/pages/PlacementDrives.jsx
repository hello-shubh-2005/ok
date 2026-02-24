import { useState, useEffect } from 'react';
import api from '../services/api';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Input from '../components/ui/Input';
import { MapPin, Briefcase, DollarSign, Users, Filter, Search } from 'lucide-react';
import '../styles/pages/placement-drives.css';

const PlacementDrives = () => {
  const [drives, setDrives] = useState([]);
  const [filteredDrives, setFilteredDrives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
  });

  useEffect(() => {
    const fetchDrives = async () => {
      try {
        const res = await api.get('/placements');
        setDrives(res.data.data.drives || []);
        setFilteredDrives(res.data.data.drives || []);
      } catch (error) {
        console.error('Error fetching placement drives:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDrives();
  }, []);

  useEffect(() => {
    let result = drives;

    if (filters.search) {
      result = result.filter(
        (drive) =>
          drive.company.toLowerCase().includes(filters.search.toLowerCase()) ||
          drive.role.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    if (filters.status !== 'all') {
      result = result.filter((drive) => drive.status === filters.status);
    }

    setFilteredDrives(result);
  }, [filters, drives]);

  if (loading) {
    return <div className="placement-loading">Loading placement drives...</div>;
  }

  return (
    <div className="placement-container">
      {/* Header */}
      <div className="placement-header">
        <div>
          <h1>Placement Drives</h1>
          <p>Live job opportunities from top companies</p>
        </div>
        <Badge variant="success">
          {filteredDrives.length} Active Drives
        </Badge>
      </div>

      {/* Filters */}
      <Card padding="lg" className="filters-card">
        <div className="filters-grid">
          <Input
            label="Search Company or Role"
            placeholder="Search..."
            icon={Search}
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="Open">Open</option>
            <option value="Closing Soon">Closing Soon</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </Card>

      {/* Drives List */}
      <div className="drives-list">
        {filteredDrives.length > 0 ? (
          filteredDrives.map((drive) => (
            <Card key={drive.id} className="drive-card" padding="lg">
              <div className="drive-header">
                <div>
                  <h3>{drive.company}</h3>
                  <p className="role">{drive.role}</p>
                </div>
                <Badge
                  variant={
                    drive.status === 'Open'
                      ? 'success'
                      : drive.status === 'Closing Soon'
                      ? 'warning'
                      : 'danger'
                  }
                >
                  {drive.status}
                </Badge>
              </div>

              <div className="drive-details">
                <span className="detail">
                  <MapPin size={16} />
                  {drive.location}
                </span>
                <span className="detail">
                  <Briefcase size={16} />
                  {drive.eligibility?.branches?.join(', ')}
                </span>
                <span className="detail">
                  <DollarSign size={16} />
                  {drive.package?.ctc}
                </span>
                <span className="detail">
                  <Users size={16} />
                  CGPA: {drive.eligibility?.cgpa}+
                </span>
              </div>

              <div className="drive-footer">
                <p className="deadline">
                  Apply by: {new Date(drive.applicationDeadline).toLocaleDateString()}
                </p>
                <div className="drive-actions">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      // Handle apply
                    }}
                  >
                    Check Eligibility
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      // Handle apply
                    }}
                  >
                    Apply Now
                  </Button>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <Card padding="lg" className="empty-state">
            <p>No placement drives matching your filters</p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default PlacementDrives;