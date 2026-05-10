import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Flame, Clock, Brain, UploadCloud, ChevronRight, FileText, CheckCircle2 } from 'lucide-react';

export default function Dashboard() {
  const pageVars = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
  };

  return (
    <motion.div 
      variants={pageVars}
      initial="initial"
      animate="animate"
      exit="exit"
      className="max-w-6xl mx-auto px-4 py-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Welcome back, Alex 👋</h1>
          <p className="text-slate-200">You're on a 5-day study streak. Keep it up!</p>
        </div>
        <div className="flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 px-3 py-1 text-[10px] rounded-full text-cyan-400 uppercase tracking-wider font-bold">
          <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
          <span>14 Day Streak</span>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card className="bg-white/5 border-white/10 rounded-3xl backdrop-blur-md">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-200 font-medium whitespace-nowrap">Focus Time Today</p>
              <p className="text-2xl font-bold text-white">2h 45m</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/5 border-white/10 rounded-3xl backdrop-blur-md">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-200 font-medium whitespace-nowrap">Quizzes Passed</p>
              <p className="text-2xl font-bold text-white">14</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border-white/10 rounded-3xl backdrop-blur-md">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-200 font-medium whitespace-nowrap">Cards Memorized</p>
              <p className="text-2xl font-bold text-white">128</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Main Actions & Recent */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Quick Actions */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Link to="/upload" className="block">
              <Card className="h-full bg-gradient-to-br from-blue-900/40 to-slate-900/50 border-blue-500/30 hover:border-blue-500/50 transition-colors backdrop-blur-md rounded-3xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardContent className="p-6 flex flex-col items-start gap-4">
                  <div className="p-3 bg-blue-500/20 rounded-xl text-blue-300">
                    <UploadCloud className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Process New Notes</h3>
                    <p className="text-sm text-indigo-200/70">Upload PDFs or text to generate study materials</p>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link to="/timer" className="block">
              <Card className="h-full bg-white/5 border-white/10 hover:border-white/20 transition-colors backdrop-blur-md rounded-3xl">
                <CardContent className="p-6 flex flex-col items-start gap-4">
                  <div className="p-3 bg-slate-800 rounded-xl text-slate-300">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Start Focus Session</h3>
                    <p className="text-sm text-slate-200">Use the Pomodoro timer to study effectively</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* Recent Materials */}
          <Card className="bg-white/5 border-white/10 backdrop-blur-md flex flex-col rounded-3xl">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                Recent Materials
                <Button variant="ghost" size="sm" className="text-slate-200 hover:text-white">View All</Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="space-y-4">
                {[
                  { title: 'Bhutanese History - Zhabdrung Ngawang Namgyal', date: 'Today', progress: 65, type: 'Mixed' },
                  { title: 'History: Cold War Summary', date: 'Yesterday', progress: 100, type: 'Notes' },
                  { title: 'Physics Formulas - Kinematics', date: '3 days ago', progress: 20, type: 'Flashcards' },
                ].map((item, i) => (
                  <Link to="/summaries" key={i} className="group flex items-center justify-between p-3 rounded-lg hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-700/50">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-200 group-hover:bg-slate-700 group-hover:text-white transition-colors">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white mb-1">{item.title}</p>
                        <div className="flex items-center gap-3 text-xs text-slate-200">
                          <span>{item.date}</span>
                          <span className="w-1 h-1 rounded-full bg-slate-600" />
                          <span>{item.type}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="hidden sm:block text-right">
                        <p className="text-xs text-slate-200 mb-1">{item.progress}% Mastered</p>
                        <Progress value={item.progress} className="w-24 h-1.5" />
                      </div>
                      <Button size="icon" variant="ghost" className="text-slate-200 hover:text-white shrink-0">
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

        </div>

        {/* Right Column - Recommended Actions & Goals */}
        <div className="space-y-8">
          
          <Card className="bg-white/5 border-white/10 backdrop-blur-md rounded-3xl">
            <CardHeader>
              <CardTitle className="text-white">Daily Goal</CardTitle>
              <CardDescription className="text-slate-200">Complete 3 focus sessions today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center mb-6">
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" className="text-slate-800" strokeWidth="8" />
                    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" className="text-blue-500" strokeWidth="8" strokeDasharray="283" strokeDashoffset="94" strokeLinecap="round" />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-3xl font-bold text-white">2</span>
                    <span className="text-slate-200 text-sm block">/ 3</span>
                  </div>
                </div>
              </div>
              <Button className="w-full bg-slate-800 hover:bg-slate-700 text-white border-0">
                Continue Studying
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-900/30 to-slate-900/50 border-blue-500/20 backdrop-blur-md rounded-3xl">
            <CardHeader>
              <CardTitle className="text-blue-100 flex items-center gap-2">
                <Brain className="w-5 h-5 text-blue-400" />
                Up Next for You
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-blue-500/20 bg-blue-500/5">
                  <h4 className="font-medium text-white mb-1">Review Bhutanese History Cards</h4>
                  <p className="text-sm text-blue-200/70 mb-3">15 cards due for spaced repetition today.</p>
                  <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-500 text-white">Review Now</Button>
                </div>
                <div className="p-4 rounded-xl border border-slate-700 bg-slate-800/50 relative overflow-hidden">
                   <h4 className="font-medium text-white mb-1">Take History Quiz</h4>
                   <p className="text-sm text-slate-200">Test your mastery of chapter 4.</p>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </motion.div>
  );
}
