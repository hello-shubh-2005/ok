import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import '../styles/pages/resources.css';

const HRCoach = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">HR Coach</h1>
        <p className="text-gray-600">Practice common HR and behavioural interview questions with AI-guided feedback.</p>
      </div>

      <Card>
        <p className="mb-4">Start mock HR interviews, get feedback on answers, and improve your soft skills.</p>
        <div className="flex gap-2">
          <Button variant="primary">Start Mock Interview</Button>
          <Button variant="outline">View Tips</Button>
        </div>
      </Card>
    </div>
  );
};

export default HRCoach;
