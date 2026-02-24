import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import '../../styles/pages/resume-builder.css';

const ResumeList = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const res = await api.get('/resume');
        setResumes(res.data.data || []);
      } catch (err) {
        console.error('Failed to fetch resumes', err);
      } finally {
        setLoading(false);
      }
    };
    fetchResumes();
  }, []);

  if (loading) return <div className="resume-loading">Loading resumes...</div>;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">My Resumes</h1>
        <Link to="/resume/create">
          <Button variant="primary">Create Resume</Button>
        </Link>
      </div>

      {resumes.length === 0 ? (
        <Card className="text-center py-12">No resumes found</Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resumes.map((r) => (
            <Card key={r._id} hover>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold">{r.title || 'Untitled'}</h3>
                  <p className="text-gray-600 text-sm">{r.summary || ''}</p>
                </div>
                <div className="space-x-2">
                  <Link to={`/resume/${r._id}`}>
                    <Button variant="outline" size="sm">Edit</Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResumeList;
