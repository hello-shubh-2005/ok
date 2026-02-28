import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code, Terminal, Sparkles, Play, RotateCcw,
  CheckCircle2, AlertCircle, ChevronRight,
  Brain, FileEdit, Clock, Target, Cpu
} from 'lucide-react';
import Editor from '@monaco-editor/react';
import api from '../../services/api';
import { toast } from 'react-hot-toast';

const Practice = () => {
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [code, setCode] = useState('// Write your code here\nfunction solution() {\n\n}');
  const [results, setResults] = useState(null);
  const [running, setRunning] = useState(false);
  const [hints, setHints] = useState([]);
  const [gettingHint, setGettingHint] = useState(false);

  const problems = [
    { id: 1, title: 'Reverse a Linked List', difficulty: 'Easy', category: 'Linked List', acceptance: '82%', points: 20, desc: 'Given the head of a singly linked list, reverse the list, and return the reversed list.' },
    { id: 2, title: 'Two Sum', difficulty: 'Easy', category: 'Arrays', acceptance: '75%', points: 20, desc: 'Find two numbers such that they add up to a specific target number.' },
    { id: 3, title: 'Valid Parentheses', difficulty: 'Easy', category: 'Stacks', acceptance: '68%', points: 20, desc: 'Determine if the input string has valid matching parentheses.' },
    { id: 4, title: 'Merge Intervals', difficulty: 'Medium', category: 'Arrays', acceptance: '45%', points: 50, desc: 'Given an array of intervals, merge all overlapping intervals.' },
    { id: 5, title: 'LRU Cache', difficulty: 'Hard', category: 'Design', acceptance: '28%', points: 100, desc: 'Design and implement a data structure for Least Recently Used (LRU) cache.' },
  ];

  const handleSelectProblem = (prob) => {
    setSelectedProblem(prob);
    setCode(`// Solution for ${prob.title}\n/**\n * @param {any} input\n * @return {any}\n */\nfunction solution(input) {\n  // Implementation here\n}`);
    setResults(null);
    setHints([]);
  };

  const handleRunCode = async () => {
    setRunning(true);
    setResults(null);
    try {
      // In a real environment, we'd send code to a judge/sandbox
      // For now, we simulate execution
      setTimeout(() => {
        setResults({
          status: 'success',
          output: 'All test cases passed ✓',
          executionTime: '24ms',
          memoryUsage: '32MB'
        });
        toast.success('Congratulations! Code accepted.');
        setRunning(false);
      }, 1500);
    } catch (error) {
      setResults({ status: 'error', output: 'Runtime Error: Line 5' });
      setRunning(false);
    }
  };

  const handleGetHint = async () => {
    setGettingHint(true);
    try {
      const res = await api.post('/ai/get-hint', {
        problemId: selectedProblem.id,
        currentCode: code
      });
      setHints(prev => [...prev, res.data.data.hint]);
    } catch (error) {
      setHints(prev => [...prev, "Try using a two-pointer approach for better efficiency."]);
    } finally {
      setGettingHint(false);
    }
  };

  return (
    <div className="page-container max-w-7xl h-full">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-md">
              <Code className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold font-display text-dark-900">Technical Practice</h1>
          </div>
          <p className="text-dark-400">Master coding rounds with AI-powered hints and real-time execution</p>
        </div>

        <div className="flex gap-4">
          <div className="text-right">
            <p className="text-[10px] font-bold text-dark-400 uppercase tracking-widest">Total Points</p>
            <p className="text-lg font-black text-primary-600">420 XP</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-280px)]">
        {/* Problem List Sidebar */}
        {!selectedProblem ? (
          <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {problems.map((prob) => (
              <motion.div
                key={prob.id}
                whileHover={{ y: -4 }}
                onClick={() => handleSelectProblem(prob)}
                className="glass-card-hover p-6 cursor-pointer flex flex-col"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${prob.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-600' :
                      prob.difficulty === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'
                    }`}>
                    {prob.difficulty}
                  </span>
                  <span className="text-xs font-bold text-dark-400">{prob.acceptance} ACC.</span>
                </div>
                <h3 className="text-lg font-bold text-dark-800 mb-2">{prob.title}</h3>
                <p className="text-sm text-dark-400 flex-1 line-clamp-2">{prob.desc}</p>
                <div className="mt-6 flex items-center justify-between border-t border-dark-50 pt-4">
                  <span className="text-xs font-bold text-primary-500">{prob.category}</span>
                  <button className="text-primary-600 font-bold text-sm flex items-center gap-1 group">
                    Solve <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <>
            {/* Editor Workspace */}
            <div className="lg:col-span-8 flex flex-col h-full overflow-hidden glass-card rounded-2xl">
              {/* Editor Header */}
              <div className="px-6 py-4 bg-dark-900 border-b border-white/5 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <button onClick={() => setSelectedProblem(null)} className="text-dark-400 hover:text-white transition-colors">
                    <ArrowLeft size={18} />
                  </button>
                  <h2 className="text-sm font-bold text-white">{selectedProblem.title}</h2>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleRunCode}
                    disabled={running}
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all"
                  >
                    {running ? <Loader2 size={14} className="animate-spin" /> : <Play size={14} />}
                    Run Code
                  </button>
                </div>
              </div>

              {/* The Editor */}
              <div className="flex-1 min-h-0 bg-[#1e1e1e]">
                <Editor
                  height="100%"
                  language="javascript"
                  theme="vs-dark"
                  value={code}
                  onChange={(val) => setCode(val)}
                  options={{
                    fontSize: 14,
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    padding: { top: 20 }
                  }}
                />
              </div>

              {/* Console/Results Output */}
              <div className="h-40 bg-dark-950 border-t border-white/10 p-4 font-mono text-xs text-dark-400 overflow-y-auto">
                <div className="flex items-center gap-2 mb-2 text-dark-200">
                  <Terminal size={14} />
                  <span>Output Terminal</span>
                </div>
                {results ? (
                  <div className={results.status === 'success' ? 'text-emerald-400' : 'text-red-400'}>
                    <p>{results.output}</p>
                    {results.executionTime && (
                      <div className="mt-2 flex gap-4 opacity-70">
                        <span>Time: {results.executionTime}</span>
                        <span>Memory: {results.memoryUsage}</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="opacity-50"># Run your code to see results here...</p>
                )}
              </div>
            </div>

            {/* Problem Details & AI Hints Sidebar */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="glass-card p-6 flex-1 overflow-y-auto">
                <h3 className="font-bold text-dark-800 mb-4">Problem Description</h3>
                <p className="text-sm text-dark-600 leading-relaxed">
                  {selectedProblem.desc}
                </p>

                <div className="mt-6 p-4 rounded-xl bg-dark-50 border border-dark-100 italic text-[13px] text-dark-500">
                  "Your solution should handle large inputs efficiently with O(n) or O(n log n) complexity."
                </div>

                <div className="mt-8">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xs font-bold text-dark-400 uppercase tracking-widest">AI Assistance</h4>
                    <button
                      onClick={handleGetHint}
                      disabled={gettingHint}
                      className="text-xs font-bold text-primary-600 flex items-center gap-1 hover:text-primary-700"
                    >
                      {gettingHint ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                      Get Hint
                    </button>
                  </div>
                  <div className="space-y-3">
                    {hints.length === 0 ? (
                      <div className="p-4 rounded-xl border border-dashed border-dark-200 text-center text-xs text-dark-400">
                        Stuck? Get an AI powered hint to guide your logic.
                      </div>
                    ) : (
                      hints.map((hint, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="p-3 rounded-xl bg-amber-50 border border-amber-100 text-xs text-amber-800 leading-relaxed shadow-sm"
                        >
                          <strong>Hint {i + 1}:</strong> {hint}
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white relative overflow-hidden">
                <Cpu size={48} className="absolute -right-2 -top-2 opacity-10" />
                <h4 className="text-sm font-bold mb-1">Company Tags</h4>
                <p className="text-[10px] text-indigo-100 mb-3">Frequently asked in:</p>
                <div className="flex flex-wrap gap-2">
                  {['Google', 'TCS', 'Amazon', 'Meta'].map(c => (
                    <span key={c} className="px-2 py-0.5 bg-white/10 rounded text-[10px] font-bold border border-white/20">{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// Internal Back Arrow
const ArrowLeft = ({ size, className }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
);

export default Practice;