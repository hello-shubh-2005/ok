import { useState } from 'react';
import { BookOpen, Clock, Target, Users } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';

const Practice = () => {
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  const categories = [
    {
      id: 1,
      name: 'Data Structures',
      questions: 120,
      difficulty: 'Medium',
      icon: '📊',
      color: 'bg-blue-100 text-blue-600',
      completionRate: 65,
    },
    {
      id: 2,
      name: 'Algorithms',
      questions: 95,
      difficulty: 'Hard',
      icon: '🔍',
      color: 'bg-purple-100 text-purple-600',
      completionRate: 45,
    },
    {
      id: 3,
      name: 'System Design',
      questions: 45,
      difficulty: 'Hard',
      icon: '🏗️',
      color: 'bg-orange-100 text-orange-600',
      completionRate: 30,
    },
    {
      id: 4,
      name: 'Behavioral',
      questions: 60,
      difficulty: 'Easy',
      icon: '💬',
      color: 'bg-green-100 text-green-600',
      completionRate: 80,
    },
    {
      id: 5,
      name: 'Database',
      questions: 55,
      difficulty: 'Medium',
      icon: '🗄️',
      color: 'bg-red-100 text-red-600',
      completionRate: 50,
    },
    {
      id: 6,
      name: 'Frontend',
      questions: 75,
      difficulty: 'Medium',
      icon: '🎨',
      color: 'bg-pink-100 text-pink-600',
      completionRate: 70,
    },
  ];

  const filteredCategories = categories;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark mb-2">Practice Questions</h1>
        <p className="text-gray-600">Master interview questions across all domains</p>
      </div>

      {/* Filter Section */}
      <div className="mb-8 flex gap-4 flex-wrap">
        {['all', 'Easy', 'Medium', 'Hard'].map((difficulty) => (
          <Button
            key={difficulty}
            variant={selectedDifficulty === difficulty ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setSelectedDifficulty(difficulty)}
          >
            {difficulty === 'all' ? 'All Levels' : difficulty}
          </Button>
        ))}
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((category) => (
          <Card key={category.id} hover className="flex flex-col">
            {/* Icon & Title */}
            <div className={`text-3xl ${category.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
              {category.icon}
            </div>

            <h3 className="text-lg font-bold text-dark mb-2">{category.name}</h3>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 my-4 py-4 border-y">
              <div>
                <p className="text-gray-600 text-xs">Questions</p>
                <p className="text-xl font-bold text-dark">{category.questions}</p>
              </div>
              <div>
                <p className="text-gray-600 text-xs">Difficulty</p>
                <Badge
                  variant={
                    category.difficulty === 'Easy'
                      ? 'success'
                      : category.difficulty === 'Medium'
                      ? 'warning'
                      : 'danger'
                  }
                  size="sm"
                >
                  {category.difficulty}
                </Badge>
              </div>
            </div>

            {/* Completion Rate */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Progress</span>
                <span className="text-sm font-semibold text-dark">
                  {category.completionRate}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all"
                  style={{ width: `${category.completionRate}%` }}
                />
              </div>
            </div>

            {/* Action Button */}
            <Button variant="primary" size="md" className="w-full mt-auto">
              Start Practicing
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Practice;