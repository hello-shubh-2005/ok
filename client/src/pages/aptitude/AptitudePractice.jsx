import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { ChevronLeft, ChevronRight, Clock, CheckCircle, XCircle } from 'lucide-react';
import '../../styles/pages/aptitude-practice.css';

const AptitudePractice = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const [topic, setTopic] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [timeSpent, setTimeSpent] = useState(0);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    const fetchTopic = async () => {
      try {
        const res = await api.get(`/aptitude/topics/${category}`);
        setTopic(res.data.data);
      } catch (error) {
        console.error('Error fetching topic:', error);
      }
    };

    fetchTopic();
  }, [category]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeSpent((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!topic) {
    return <div className="practice-loading">Loading questions...</div>;
  }

  const questions = topic.questions || [];
  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = (answer) => {
    setUserAnswers({
      ...userAnswers,
      [currentQuestionIndex]: answer,
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q, index) => {
      if (userAnswers[index] === q.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / questions.length) * 100);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  if (showResults) {
    const score = calculateScore();
    const correctCount = Object.values(userAnswers).filter(
      (answer, index) => answer === questions[index]?.correctAnswer
    ).length;

    return (
      <div className="practice-container">
        <Card className="results-card" padding="lg">
          <h1>Practice Complete! 🎉</h1>
          
          <div className="results-summary">
            <div className="result-stat">
              <span className="result-label">Score</span>
              <span className="result-value">{score}%</span>
            </div>
            <div className="result-stat">
              <span className="result-label">Correct</span>
              <span className="result-value">
                {correctCount}/{questions.length}
              </span>
            </div>
            <div className="result-stat">
              <span className="result-label">Time Spent</span>
              <span className="result-value">{formatTime(timeSpent)}</span>
            </div>
          </div>

          {/* Detailed Results */}
          <div className="detailed-results">
            {questions.map((q, index) => (
              <div key={index} className="result-item">
                <div className="result-question">
                  <span className="question-number">Q{index + 1}</span>
                  <span className={`result-icon ${userAnswers[index] === q.correctAnswer ? 'correct' : 'incorrect'}`}>
                    {userAnswers[index] === q.correctAnswer ? <CheckCircle /> : <XCircle />}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="results-actions">
            <Button variant="outline" onClick={() => navigate('/aptitude')}>
              Back to Topics
            </Button>
            <Button variant="primary" onClick={() => {
              setCurrentQuestionIndex(0);
              setUserAnswers({});
              setTimeSpent(0);
              setShowResults(false);
            }}>
              Retake Test
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="practice-container">
      {/* Progress */}
      <div className="practice-header">
        <Button
          variant="outline"
          onClick={() => navigate('/aptitude')}
          icon={ChevronLeft}
        >
          Back
        </Button>
        <div className="progress-info">
          <h2>{topic.name || 'Practice'}</h2>
          <p>
            Question {currentQuestionIndex + 1} of {questions.length}
          </p>
        </div>
        <div className="timer">
          <Clock size={20} />
          <span>{formatTime(timeSpent)}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-bar-container">
        <div
          className="progress-bar"
          style={{
            width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
          }}
        ></div>
      </div>

      {/* Question Card */}
      <Card className="question-card" padding="lg">
        <div className="question-header">
          <h3>Question {currentQuestionIndex + 1}</h3>
          <span className="question-difficulty">
            {currentQuestion?.difficulty || 'Medium'}
          </span>
        </div>

        <p className="question-text">{currentQuestion?.question}</p>

        {/* Options */}
        <div className="options-container">
          {['A', 'B', 'C', 'D'].map((option) => (
            <label
              key={option}
              className={`option ${
                userAnswers[currentQuestionIndex] === option ? 'selected' : ''
              }`}
            >
              <input
                type="radio"
                name={`question-${currentQuestionIndex}`}
                value={option}
                checked={userAnswers[currentQuestionIndex] === option}
                onChange={() => handleAnswerSelect(option)}
              />
              <span className="option-letter">{option}</span>
              <span className="option-text">
                {currentQuestion?.options?.[option] || ''}
              </span>
            </label>
          ))}
        </div>

        {/* Explanation (shown after answer selected) */}
        {userAnswers[currentQuestionIndex] && (
          <div className="explanation">
            <h4>Explanation:</h4>
            <p>{currentQuestion?.explanation || 'No explanation available'}</p>
          </div>
        )}
      </Card>

      {/* Navigation */}
      <div className="navigation-buttons">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
          icon={ChevronLeft}
        >
          Previous
        </Button>

        <Button
          variant="primary"
          onClick={handleNext}
          icon={ChevronRight}
        >
          {currentQuestionIndex === questions.length - 1 ? 'Submit' : 'Next'}
        </Button>
      </div>

      {/* Question List */}
      <Card className="question-list-card" padding="lg">
        <h3>Question Navigation</h3>
        <div className="question-list">
          {questions.map((_, index) => (
            <button
              key={index}
              className={`question-nav-item ${
                currentQuestionIndex === index ? 'active' : ''
              } ${userAnswers[index] ? 'answered' : ''}`}
              onClick={() => setCurrentQuestionIndex(index)}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default AptitudePractice;