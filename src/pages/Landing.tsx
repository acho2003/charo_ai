import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { BrainCircuit, Sparkles, Timer, Zap, ChevronRight, BookOpen, FileQuestion } from 'lucide-react';

export default function Landing() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', bounce: 0.4 } },
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-transparent">
      {/* Background Orbs Removed as they are in App.tsx now */}
      
      <div className="max-w-6xl mx-auto px-4 relative z-10 w-full pt-20 pb-20">
        <motion.div
          variants={containerVars}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center max-w-4xl mx-auto"
        >
          <motion.div variants={itemVars} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-400 text-[10px] uppercase tracking-wider font-bold mb-6 backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Study Environment</span>
          </motion.div>
          
          <motion.h1 variants={itemVars} className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 bg-gradient-to-br from-white via-cyan-100 to-blue-400 bg-clip-text text-transparent">
            Supercharge Your <br className="hidden md:block" /> Study Sessions
          </motion.h1>
          
          <motion.p variants={itemVars} className="text-lg md:text-xl text-slate-200 max-w-2xl mb-10 leading-relaxed">
            Upload your notes, and let our AI generate summaries, interactive flashcards, and quizzes. Manage your time with an integrated Pomodoro timer to maximize retention.
          </motion.p>
          
          <motion.div variants={itemVars} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link to="/dashboard">
              <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-base bg-gradient-to-r from-blue-600 to-indigo-600 border border-transparent shadow-lg shadow-blue-900/20 text-white transition-all active:scale-[0.98] hover:opacity-90 rounded-xl font-bold">
                Get Started Free
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/timer">
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-base glass-btn rounded-xl bg-white/5 border-white/10 hover:bg-white/10 backdrop-blur-md">
                Try the Timer
                <Timer className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Feature Cards Showcase */}
        <motion.div 
          variants={containerVars}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-6 mt-32"
        >
          {[
            {
              title: "AI Note Processing",
              desc: "Instantly turn raw notes or PDFs into clean, readable summaries.",
              icon: BookOpen,
              color: "text-blue-400",
              bg: "bg-blue-400/10",
              border: "border-blue-400/20"
            },
            {
              title: "Smart Flashcards",
              desc: "Automatically extracted key concepts for spaced repetition learning.",
              icon: BrainCircuit,
              color: "text-cyan-400",
              bg: "bg-cyan-400/10",
              border: "border-cyan-400/20"
            },
            {
              title: "Interactive Quizzes",
              desc: "Test your knowledge with AI-generated multiple choice questions.",
              icon: FileQuestion,
              color: "text-purple-400",
              bg: "bg-purple-400/10",
              border: "border-purple-400/20"
            }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              variants={itemVars}
              className="group relative rounded-3xl border border-white/10 bg-white/5 p-8 overflow-hidden backdrop-blur-md transition-colors hover:bg-white/10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-6 bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                <feature.icon className={`w-6 h-6 \${feature.color}`} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-200 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
