import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Home, Timer, Upload, LayoutPanelLeft, FileQuestion, BookOpen, Menu, X, FileText } from 'lucide-react';
import { useState } from 'react';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';

import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import TimerPage from './pages/TimerPage';
import UploadPage from './pages/UploadPage';
import FlashcardsPage from './pages/FlashcardsPage';
import QuizPage from './pages/QuizPage';
import SummariesPage from './pages/SummariesPage';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isLanding = location.pathname === '/';

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutPanelLeft },
    { name: 'Summaries', path: '/summaries', icon: FileText },
    { name: 'Flashcards', path: '/flashcards', icon: BookOpen },
    { name: 'Quiz', path: '/quiz', icon: FileQuestion },
    { name: 'Timer', path: '/timer', icon: Timer },
    { name: 'Upload', path: '/upload', icon: Upload },
  ];

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-[#020617] text-slate-100 font-sans selection:bg-cyan-500/30 overflow-x-hidden relative">
        {/* Background Ambient Glow */}
        <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />
        {!isLanding && (
          <nav className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-white/5 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
              <Link to="/dashboard" className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-blue-500/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 uppercase">AI Charo</span>
              </Link>
              
              <div className="hidden md:flex items-center gap-1">
                {navItems.map((item) => (
                  <Link key={item.path} to={item.path}>
                    <Button variant={location.pathname.startsWith(item.path) ? "secondary" : "ghost"} size="sm" className={`gap-2 ${location.pathname.startsWith(item.path) ? 'bg-white/5 text-blue-400 border border-blue-500/20 hover:bg-white/10' : 'text-slate-200 hover:text-white hover:bg-white/5'}`}>
                      <item.icon className="w-4 h-4" />
                      {item.name}
                    </Button>
                  </Link>
                ))}
              </div>

              <div className="md:hidden flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                  {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </Button>
              </div>
            </div>
            
            <AnimatePresence>
              {isMobileMenuOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="md:hidden border-b border-white/5 bg-slate-900/95 backdrop-blur-xl overflow-hidden"
                >
                  <div className="flex flex-col p-4 gap-2">
                    {navItems.map((item) => (
                      <Link key={item.path} to={item.path} onClick={() => setIsMobileMenuOpen(false)}>
                        <Button variant={location.pathname.startsWith(item.path) ? "secondary" : "ghost"} className="w-full justify-start gap-3">
                          <item.icon className="w-4 h-4" />
                          {item.name}
                        </Button>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </nav>
        )}

        <main className={!isLanding ? "pt-16" : ""}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Landing />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/timer" element={<TimerPage />} />
              <Route path="/upload" element={<UploadPage />} />
              <Route path="/flashcards" element={<FlashcardsPage />} />
              <Route path="/quiz" element={<QuizPage />} />
              <Route path="/summaries" element={<SummariesPage />} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </TooltipProvider>
  );
}
