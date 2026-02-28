import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Clock, CheckCircle2, XCircle, Sparkles, Loader2 } from 'lucide-react';
import api from '../../services/api';

const sampleQuestions = {
  quantitative: [
    { question: 'If a product is sold at 20% profit, and the cost price is ₹500, what is the selling price?', options: ['₹550', '₹600', '₹650', '₹700'], correct: 1, explanation: 'Profit = 20% of 500 = ₹100. SP = CP + Profit = 500 + 100 = ₹600.' },
    { question: 'A train running at 60 km/hr crosses a pole in 9 seconds. What is the length of the train?', options: ['120m', '150m', '180m', '200m'], correct: 1, explanation: 'Speed = 60 × (5/18) = 50/3 m/s. Length = Speed × Time = (50/3) × 9 = 150m.' },
    { question: 'Two pipes can fill a tank in 20 and 30 minutes respectively. If both pipes are opened, how long will it take?', options: ['10 min', '12 min', '15 min', '25 min'], correct: 1, explanation: '1/20 + 1/30 = 5/60 = 1/12. Together they take 12 minutes.' },
    { question: 'What is the compound interest on ₹10,000 for 2 years at 10% per annum?', options: ['₹2,000', '₹2,100', '₹2,200', '₹2,500'], correct: 1, explanation: 'CI = P(1 + r/100)^n - P = 10000(1.1)² - 10000 = 12100 - 10000 = ₹2100.' },
    { question: 'How many 3-digit numbers are divisible by 7?', options: ['128', '127', '129', '130'], correct: 0, explanation: 'First 3-digit number divisible by 7 = 105, Last = 994. Count = (994-105)/7 + 1 = 128.' },
  ],
  logical: [
    { question: 'Find the next in the series: 2, 6, 12, 20, 30, ?', options: ['40', '42', '44', '46'], correct: 1, explanation: 'Differences: 4, 6, 8, 10, 12. Next = 30 + 12 = 42.' },
    {
      question: 'If APPLE = 50, BANANA = 42, then CHERRY = ?', options: ['60', '62', '65', '68'], correct: 2, explanation: 'Sum of positions: CHERRY = 3+8+5+18+18+25 = 65. (Note: simplified)'
    },
    { question: 'In a row of students, Ram is 8th from left and Shyam is 5th from right. If they interchange, Ram becomes 12th from left. How many students are there?', options: ['16', '17', '18', '19'], correct: 0, explanation: 'After interchange, Ram is 12th from left (was Shyam\'s position, which was 5th from right). Total = 12 + 5 - 1 = 16.' },
  ],
  verbal: [
    { question: 'Choose the synonym of "Eloquent":', options: ['Silent', 'Articulate', 'Clumsy', 'Vague'], correct: 1, explanation: 'Eloquent means fluent or persuasive in speaking or writing, which is similar to articulate.' },
    { question: 'Choose the antonym of "Benevolent":', options: ['Kind', 'Generous', 'Malevolent', 'Helpful'], correct: 2, explanation: 'Benevolent means well-meaning and kindly. Malevolent means having or showing a wish to do evil to others.' },
  ],
  'data-interpretation': [
    { question: 'In a pie chart showing expenses, if rent is 25% and total expenses are ₹80,000, what is the rent amount?', options: ['₹15,000', '₹20,000', '₹25,000', '₹30,000'], correct: 1, explanation: '25% of 80,000 = ₹20,000.' },
  ],
};

const AptitudePractice = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(30);

  const questions = sampleQuestions[category] || sampleQuestions.quantitative;

  useEffect(() => {
    if (timeLeft > 0 && !showResult) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, showResult]);

  useEffect(() => {
    setTimeLeft(30);
    setSelectedAnswer(null);
    setShowResult(false);
  }, [currentQ]);

  const handleSelect = (index) => {
    if (showResult) return;
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    setShowResult(true);
    const isCorrect = selectedAnswer === questions[currentQ].correct;
    if (isCorrect) setScore(score + 1);
    setAnswers([...answers, { question: currentQ, selected: selectedAnswer, correct: questions[currentQ].correct, isCorrect }]);
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    }
  };

  const isComplete = answers.length === questions.length;

  const categoryNames = {
    quantitative: 'Quantitative Aptitude',
    logical: 'Logical Reasoning',
    verbal: 'Verbal Ability',
    'data-interpretation': 'Data Interpretation',
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="page-container max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate('/aptitude')} className="p-2 rounded-lg hover:bg-dark-50 transition-colors">
          <ArrowLeft className="w-5 h-5 text-dark-500" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-dark-900 font-display">{categoryNames[category] || 'Practice'}</h1>
          <p className="text-sm text-dark-400">Question {currentQ + 1} of {questions.length}</p>
        </div>
      </div>

      {!isComplete ? (
        <div className="space-y-6">
          {/* Progress + Timer */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1 bg-dark-100 rounded-full h-2 mr-4">
              <div className="bg-gradient-to-r from-primary-500 to-emerald-500 h-2 rounded-full transition-all" style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }} />
            </div>
            <div className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium ${timeLeft <= 10 ? 'bg-red-50 text-red-600' : 'bg-dark-50 text-dark-600'}`}>
              <Clock className="w-3.5 h-3.5" />
              {timeLeft}s
            </div>
          </div>

          {/* Question */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQ}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card p-6 rounded-2xl"
            >
              <p className="text-lg font-medium text-dark-900 mb-6">{questions[currentQ].question}</p>

              <div className="space-y-3">
                {questions[currentQ].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelect(i)}
                    disabled={showResult}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${showResult
                      ? i === questions[currentQ].correct
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                        : i === selectedAnswer
                          ? 'border-red-500 bg-red-50 text-red-800'
                          : 'border-dark-100 text-dark-500'
                      : selectedAnswer === i
                        ? 'border-primary-500 bg-primary-50 text-primary-800'
                        : 'border-dark-100 hover:border-primary-300 hover:bg-primary-50/50 text-dark-700'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-semibold ${showResult && i === questions[currentQ].correct
                        ? 'bg-emerald-500 text-white'
                        : showResult && i === selectedAnswer
                          ? 'bg-red-500 text-white'
                          : selectedAnswer === i
                            ? 'bg-primary-500 text-white'
                            : 'bg-dark-100 text-dark-500'
                        }`}>
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="text-sm">{opt}</span>
                      {showResult && i === questions[currentQ].correct && <CheckCircle2 className="w-5 h-5 text-emerald-500 ml-auto" />}
                      {showResult && i === selectedAnswer && i !== questions[currentQ].correct && <XCircle className="w-5 h-5 text-red-500 ml-auto" />}
                    </div>
                  </button>
                ))}
              </div>

              {/* Explanation */}
              {showResult && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-4 rounded-xl bg-primary-50 border border-primary-100">
                  <p className="text-sm font-medium text-primary-700 mb-1 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> Explanation
                  </p>
                  <p className="text-sm text-dark-600">{questions[currentQ].explanation}</p>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3">
            {!showResult ? (
              <button onClick={handleSubmit} disabled={selectedAnswer === null} className="gradient-btn flex items-center gap-2 disabled:opacity-40">
                Submit Answer
              </button>
            ) : (
              <button onClick={handleNext} className="gradient-btn flex items-center gap-2" disabled={currentQ >= questions.length - 1 && answers.length >= questions.length}>
                Next Question <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Results Summary */
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-8 rounded-2xl text-center">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center mx-auto mb-4 shadow-glow">
            <CheckCircle2 className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-dark-900 font-display mb-2">Practice Complete!</h2>
          <p className="text-4xl font-bold gradient-text mb-4">{score}/{questions.length}</p>
          <p className="text-dark-400 mb-6">You scored {Math.round((score / questions.length) * 100)}% accuracy</p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => navigate('/aptitude')} className="outline-btn">Back to Categories</button>
            <button onClick={() => { setCurrentQ(0); setScore(0); setAnswers([]); }} className="gradient-btn">Retry</button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default AptitudePractice;