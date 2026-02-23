import { ArrowRight, Zap, Award, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const Home = () => {
  return (
    <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 min-h-screen">
      {/* Hero Section */}
      <nav className="bg-white bg-opacity-10 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">Interview.AI</h1>
          <Link to="/login">
            <Button variant="ghost" className="text-white hover:bg-white hover:bg-opacity-20">
              Sign In
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Master Interviews with AI
          </h2>
          <p className="text-xl text-white text-opacity-90 mb-8">
            Get real-time feedback, practice with AI, and land your dream job
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/register">
              <Button variant="primary" size="lg">
                Get Started <ArrowRight size={20} />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="border-white text-white">
              Learn More
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {[
            {
              icon: Zap,
              title: 'Live Interviews',
              description: 'Practice with real interview scenarios',
            },
            {
              icon: Award,
              title: 'AI Feedback',
              description: 'Get detailed analysis of your performance',
            },
            {
              icon: Users,
              title: 'Resume Builder',
              description: 'Create professional resumes instantly',
            },
          ].map((feature) => (
            <div key={feature.title} className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl p-8 text-white">
              <feature.icon size={40} className="mb-4" />
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-opacity-80">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;