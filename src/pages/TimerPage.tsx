import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw, Coffee, Brain, Settings2 } from 'lucide-react';

export default function TimerPage() {
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);

  const FOCUS_TIME = 25 * 60;
  const BREAK_TIME = 5 * 60;

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Play sound or notify
      setMode(mode === 'focus' ? 'break' : 'focus');
      setTimeLeft(mode === 'focus' ? BREAK_TIME : FOCUS_TIME);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, mode]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'focus' ? FOCUS_TIME : BREAK_TIME);
  };

  const switchMode = (newMode: 'focus' | 'break') => {
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(newMode === 'focus' ? FOCUS_TIME : BREAK_TIME);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const totalTime = mode === 'focus' ? FOCUS_TIME : BREAK_TIME;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 flex flex-col items-center">
      
      <div className="flex bg-white/5 p-1 rounded-full border border-white/10 mb-12 backdrop-blur-md">
        <button
          onClick={() => switchMode('focus')}
          className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all ${
            mode === 'focus' ? 'bg-cyan-500 text-slate-900 shadow-lg' : 'text-slate-200 hover:text-white'
          }`}
        >
          <Brain className="w-4 h-4" />
          Focus
        </button>
        <button
          onClick={() => switchMode('break')}
          className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all ${
            mode === 'break' ? 'bg-blue-500 text-white shadow-lg' : 'text-slate-200 hover:text-white'
          }`}
        >
          <Coffee className="w-4 h-4" />
          Break
        </button>
      </div>

      <Card className="w-full max-w-md bg-gradient-to-b from-white/10 to-transparent border border-white/10 rounded-[32px] backdrop-blur-xl shadow-2xl relative overflow-hidden">
        {/* Animated background glow */}
        <div className={`absolute -inset-0.5 opacity-20 blur-2xl transition-all duration-1000 ${
          mode === 'focus' ? isActive ? 'bg-cyan-500 scale-110' : 'bg-cyan-500/50' : isActive ? 'bg-blue-500 scale-110' : 'bg-blue-500/50'
        }`} />
        
        <CardContent className="p-8 sm:p-12 relative z-10 flex flex-col items-center">
          
          <div className="relative w-64 h-64 mb-10 flex items-center justify-center">
            {/* SVG Circle Progress */}
            <svg className="w-full h-full transform -rotate-90 absolute inset-0" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" className="text-slate-800/80" strokeWidth="2" />
              <motion.circle
                cx="50"
                cy="50"
                r="48"
                fill="none"
                stroke="currentColor"
                className={mode === 'focus' ? 'text-cyan-400' : 'text-blue-400'}
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ strokeDasharray: "301", strokeDashoffset: "301" }}
                animate={{ strokeDashoffset: 301 - (progress / 100) * 301 }}
                transition={{ duration: 1, ease: "linear" }}
              />
            </svg>
            
            <div className="absolute text-center">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={formatTime(timeLeft)}
                  initial={{ y: 20, opacity: 0, filter: 'blur(4px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -20, opacity: 0, filter: 'blur(4px)' }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="text-8xl font-mono tracking-tighter font-light bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent"
                >
                  {formatTime(timeLeft)}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={resetTimer}
              className="w-14 h-14 rounded-full bg-white/10 border-white/10 hover:bg-white/20 transition-all text-slate-200 hover:text-white"
            >
              <RotateCcw className="w-6 h-6" />
            </Button>
            
            <Button
              onClick={toggleTimer}
              className={`px-8 py-3 h-14 rounded-full shadow-xl shadow-white/10 transition-colors font-bold ${
                mode === 'focus' 
                  ? 'bg-white hover:bg-cyan-100 text-slate-900' 
                  : 'bg-white hover:bg-blue-100 text-slate-900'
              }`}
            >
              {isActive ? 'Pause Timer' : 'Start Timer'}
            </Button>

            <Button
              variant="outline"
              size="icon"
              className="w-14 h-14 rounded-full bg-white/10 border-white/10 hover:bg-white/20 transition-all text-slate-200 hover:text-white"
            >
              <Settings2 className="w-6 h-6" />
            </Button>
          </div>
          
        </CardContent>
      </Card>
      
      <div className="mt-12 text-center max-w-md">
        <h3 className="text-lg font-medium text-white mb-2">Current Task</h3>
        <div className="px-4 py-3 bg-slate-900/50 border border-slate-800 rounded-lg text-slate-300 backdrop-blur-md">
          Review Bhutanese History Flashcards
        </div>
      </div>
      
    </div>
  );
}
