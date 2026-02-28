import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic, MicOff, Send, Loader2, Sparkles,
  MessageSquare, Brain, Terminal, ChevronRight,
  AlertCircle, ShieldCheck
} from 'lucide-react';
import useSocket from '../../hooks/useSocket';
import { toast } from 'react-hot-toast';

const InterviewSession = () => {
  const { on, emit, off } = useSocket();
  const location = useLocation();
  const navigate = useNavigate();
  const [session, setSession] = useState({
    id: null,
    questions: [],
    currentIndex: 0,
    transcript: [],
    status: 'connecting' // connecting, in-progress, completing, finished
  });

  const [answer, setAnswer] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    // Scroll to bottom when transcript updates
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [session.transcript]);

  useEffect(() => {
    // 🔌 Socket Listeners
    on('interview:questions', (data) => {
      setSession(prev => ({
        ...prev,
        id: data.interviewId,
        questions: data.questions,
        status: 'in-progress',
        transcript: [{ role: 'ai', text: data.questions[0] }]
      }));
    });

    on('interview:followUp', (data) => {
      setSession(prev => ({
        ...prev,
        transcript: [...prev.transcript, { role: 'ai', text: data.question }]
      }));
      setIsTyping(false);
    });

    on('interview:complete', (data) => {
      toast.success('Interview completed! Analyzing your results...');
      setSession(prev => ({ ...prev, status: 'finished' }));
      setTimeout(() => {
        navigate(`/interviews/${data.interviewId}/results`, { state: { results: data } });
      }, 2000);
    });

    on('error', (err) => {
      toast.error(err.message || 'Something went wrong');
    });

    return () => {
      off('interview:questions');
      off('interview:followUp');
      off('interview:complete');
      off('error');
    };
  }, [on, off, navigate]);

  const handleSubmitAnswer = () => {
    if (!answer.trim() || session.status !== 'in-progress') return;

    const currentAnswer = answer.trim();
    setAnswer('');

    // Update local transcript immediately for UI feedback
    setSession(prev => ({
      ...prev,
      transcript: [...prev.transcript, { role: 'user', text: currentAnswer }]
    }));

    setIsTyping(true);

    // Emit to backend
    emit('interview:answer', {
      interviewId: session.id,
      answer: currentAnswer
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmitAnswer();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] bg-[#F8FAFC]">
      {/* Dynamic Header */}
      <header className="bg-white border-b border-dark-100 px-6 py-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <h2 className="font-bold text-dark-900 leading-tight">AI Mock Interview Session</h2>
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`w-2 h-2 rounded-full animate-pulse ${session.status === 'in-progress' ? 'bg-emerald-500' : 'bg-dark-300'}`} />
              <span className="text-xs font-medium text-dark-400 capitalize">{session.status.replace('-', ' ')}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex flex-col items-end mr-2">
            <span className="text-[10px] font-bold text-dark-400 uppercase tracking-widest">Progress</span>
            <span className="text-xs font-bold text-primary-600">Question {session.currentIndex + 1} / {session.questions.length || '?'}</span>
          </div>
          <button
            className="px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-xl transition-colors"
            onClick={() => { if (confirm('Exit session? Progress will be lost.')) navigate('/dashboard'); }}
          >
            End Early
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chat Area */}
        <section className="flex-1 flex flex-col bg-white">
          <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6">
            <AnimatePresence initial={false}>
              {session.transcript.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-dark-100 text-dark-600' : 'bg-primary-500 text-white'
                      }`}>
                      {msg.role === 'user' ? <Brain size={16} /> : <Sparkles size={16} />}
                    </div>
                    <div className={`px-5 py-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user'
                        ? 'bg-primary-600 text-white rounded-tr-none'
                        : 'bg-dark-50 text-dark-800 border border-dark-100 rounded-tl-none'
                      }`}>
                      {msg.text}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isTyping && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary-500 text-white flex items-center justify-center">
                    <Sparkles size={16} />
                  </div>
                  <div className="bg-dark-50 px-5 py-3 rounded-2xl border border-dark-100">
                    <Loader2 className="w-4 h-4 animate-spin text-primary-500" />
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-6 bg-white border-t border-dark-100">
            <div className="max-w-4xl mx-auto">
              <div className="relative group">
                <textarea
                  className="w-full bg-dark-50 border border-dark-200 rounded-2xl px-6 py-4 pr-32 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all min-h-[100px] resize-none text-dark-800 placeholder-dark-400"
                  placeholder="Type your response here... Use Shift+Enter for new lines."
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  onKeyDown={handleKeyPress}
                  disabled={isTyping || session.status !== 'in-progress'}
                />

                <div className="absolute right-4 bottom-4 flex items-center gap-2">
                  <button className="p-2 rounded-xl text-dark-400 hover:bg-dark-100 transition-colors" title="Speech to text (Coming Soon)">
                    <Mic size={20} />
                  </button>
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={!answer.trim() || isTyping}
                    className="flex items-center gap-2 px-6 py-2.5 bg-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-600/20 active:scale-95 disabled:opacity-50 disabled:active:scale-100 transition-all"
                  >
                    <span>Send</span>
                    <Send size={16} />
                  </button>
                </div>
              </div>
              <p className="mt-3 text-[10px] text-dark-400 font-medium text-center uppercase tracking-widest">
                AI Interviewer is listening. Provide detailed answers for better scoring.
              </p>
            </div>
          </div>
        </section>

        {/* Sidebar Info - Only on Desktop */}
        <aside className="hidden xl:flex w-80 border-l border-dark-100 flex-col bg-white">
          <div className="p-6 space-y-8">
            <div>
              <h3 className="text-xs font-bold text-dark-400 uppercase tracking-widest mb-4">Preparation Tips</h3>
              <div className="space-y-4">
                {[
                  { title: 'STAR Method', desc: 'Situation, Task, Action, Result for behavioral answers.', icon: Brain },
                  { title: 'Be Specific', desc: 'Quantify your results whenever possible.', icon: Terminal }
                ].map((tip, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="p-1.5 rounded-lg bg-primary-50 text-primary-500 shrink-0 h-fit">
                      <tip.icon size={14} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-dark-800">{tip.title}</h4>
                      <p className="text-[11px] text-dark-400 mt-1 leading-relaxed">{tip.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-dark-900 text-white relative overflow-hidden">
              <ShieldCheck className="absolute -right-2 -bottom-2 w-16 h-16 text-white/10" />
              <p className="text-xs font-bold text-primary-400 uppercase mb-2">Live AI Score</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-display font-bold">--</span>
                <span className="text-xs font-semibold text-dark-400">/ 100</span>
              </div>
              <p className="text-[10px] text-dark-400 mt-2 leading-relaxed">
                Score will be finalized and detailed after session completion.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default InterviewSession;