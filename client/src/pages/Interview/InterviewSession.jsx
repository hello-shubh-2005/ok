import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Mic, StopCircle, Play, Volume2 } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';

const InterviewSession = () => {
  const { id } = useParams();
  const [isRecording, setIsRecording] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const questions = [
    {
      id: 1,
      text: 'Tell us about yourself and your background.',
      category: 'Behavioral',
      duration: 60,
    },
    {
      id: 2,
      text: 'What are your strengths and weaknesses?',
      category: 'Behavioral',
      duration: 60,
    },
    {
      id: 3,
      text: 'Write code to reverse a string.',
      category: 'Technical',
      duration: 300,
    },
  ];

  const currentQuestion = questions[currentQuestionIndex];

  const handleStartRecording = () => {
    setIsRecording(true);
    // TODO: Implement actual recording logic
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    // TODO: Save recording
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setTimeLeft(questions[currentQuestionIndex + 1].duration);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Timer & Progress */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="text-center">
          <p className="text-gray-600 text-sm mb-2">Time Remaining</p>
          <p className="text-4xl font-bold text-blue-600">
            {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
          </p>
        </Card>

        <Card className="text-center">
          <p className="text-gray-600 text-sm mb-2">Question</p>
          <p className="text-4xl font-bold text-purple-600">
            {currentQuestionIndex + 1} / {questions.length}
          </p>
        </Card>

        <Card className="text-center">
          <p className="text-gray-600 text-sm mb-2">Status</p>
          <Badge variant={isRecording ? 'danger' : 'warning'} size="lg">
            {isRecording ? 'Recording...' : 'Ready'}
          </Badge>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Question Display */}
        <div className="lg:col-span-2">
          <Card>
            <div className="mb-6">
              <Badge variant="secondary">{currentQuestion.category}</Badge>
              <h2 className="text-2xl font-bold text-dark mt-4 mb-4">
                {currentQuestion.text}
              </h2>
            </div>

            {/* Recording Controls */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <div className="flex flex-col items-center gap-4">
                {isRecording && (
                  <div className="flex items-center gap-2 text-red-600">
                    <span className="w-3 h-3 bg-red-600 rounded-full animate-pulse" />
                    <span className="font-semibold">Recording in progress...</span>
                  </div>
                )}

                <div className="flex gap-4">
                  {!isRecording ? (
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={handleStartRecording}
                      className="gap-2"
                    >
                      <Mic size={20} />
                      Start Recording
                    </Button>
                  ) : (
                    <Button
                      variant="danger"
                      size="lg"
                      onClick={handleStopRecording}
                      className="gap-2"
                    >
                      <StopCircle size={20} />
                      Stop Recording
                    </Button>
                  )}

                  <Button variant="outline" size="lg" className="gap-2">
                    <Volume2 size={20} />
                    Replay Question
                  </Button>
                </div>
              </div>
            </div>

            {/* Text Area for Notes */}
            <textarea
              rows="6"
              placeholder="Your answer will be recorded and analyzed..."
              disabled={!isRecording}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none disabled:bg-gray-100"
            />

            {/* Navigation */}
            <div className="flex justify-between mt-6">
              <Button
                variant="outline"
                disabled={currentQuestionIndex === 0}
                onClick={() => setCurrentQuestionIndex(currentQuestionIndex - 1)}
              >
                Previous Question
              </Button>
              <Button
                variant="primary"
                onClick={handleNextQuestion}
                disabled={currentQuestionIndex === questions.length - 1}
              >
                Next Question
              </Button>
            </div>
          </Card>
        </div>

        {/* Sidebar - Questions List */}
        <div>
          <Card>
            <h3 className="text-lg font-bold text-dark mb-4">Questions</h3>
            <div className="space-y-2">
              {questions.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestionIndex(idx)}
                  className={`w-full text-left p-3 rounded-lg transition ${
                    idx === currentQuestionIndex
                      ? 'bg-blue-100 border-2 border-blue-600'
                      : 'bg-gray-100 border-2 border-gray-200 hover:bg-gray-200'
                  }`}
                >
                  <p className="font-semibold text-sm">Q{idx + 1}</p>
                  <p className="text-xs text-gray-600 mt-1 truncate">{q.text}</p>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default InterviewSession;