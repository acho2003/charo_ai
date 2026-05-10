import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, XCircle, ArrowRight, Home, Brain, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';

const MOCK_QUIZ = [
  {
    id: 1,
    question: "Which king introduced the development philosophy of Gross National Happiness?",
    options: ["Jigme Wangchuck", "Jigme Dorji Wangchuck", "Jigme Singye Wangchuck", "Jigme Khesar Namgyel Wangchuck"],
    correctAnswer: 2,
    explanation: "The Fourth King of Bhutan, Jigme Singye Wangchuck, introduced the philosophy of Gross National Happiness (GNH) in the early 1970s."
  },
  {
    id: 2,
    question: "What is the name of the traditional Bhutanese dress for men?",
    options: ["Kira", "Gho", "Daura", "Wonju"],
    correctAnswer: 1,
    explanation: "The Gho is the traditional and national dress for men in Bhutan, introduced by Zhabdrung Ngawang Namgyal."
  },
  {
    id: 3,
    question: "In which year did Bhutan become a constitutional monarchy?",
    options: ["1907", "1952", "2005", "2008"],
    correctAnswer: 3,
    explanation: "Bhutan transitioned from an absolute monarchy to a constitutional monarchy in 2008 with the adoption of its first Constitution."
  }
];

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const question = MOCK_QUIZ[currentQuestion];
  const progress = ((currentQuestion) / MOCK_QUIZ.length) * 100;

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    
    if (index === question.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < MOCK_QUIZ.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  if (showResults) {
    const percentage = Math.round((score / MOCK_QUIZ.length) * 100);
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white/5 border border-white/10 rounded-3xl p-12 backdrop-blur-md relative overflow-hidden text-center">
          <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-cyan-400 to-blue-600" />
          
          <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-600 p-[2px] rounded-full mx-auto mb-8">
            <div className="w-full h-full bg-[#020617] rounded-full flex items-center justify-center">
                <Trophy className="w-10 h-10 text-cyan-400" />
            </div>
          </div>
          
          <h2 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h2>
          <p className="text-slate-200 mb-8 font-medium">Bhutanese History & Culture Quiz</p>
          
          <div className="flex justify-center items-center gap-8 mb-10">
              <div className="text-center">
                  <p className="text-5xl font-bold text-white mb-2">{percentage}%</p>
                  <p className="text-sm text-slate-300 uppercase tracking-wider font-semibold">Score</p>
              </div>
              <div className="w-px h-16 bg-slate-800" />
              <div className="text-center">
                  <p className="text-5xl font-bold text-white mb-2">{score}/{MOCK_QUIZ.length}</p>
                  <p className="text-sm text-slate-300 uppercase tracking-wider font-semibold">Correct</p>
              </div>
          </div>

          <div className="flex gap-4 justify-center">
            <Link to="/dashboard">
              <Button variant="outline" className="bg-white/5 border-white/10 hover:bg-white/10 text-white">
                <Home className="w-4 h-4 mr-2" /> Dashboard
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
         <div className="flex items-center gap-3 bg-purple-500/10 border border-purple-500/20 px-4 py-2 rounded-lg text-purple-300 hidden md:flex">
            <Brain className="w-4 h-4" /> AI Generated Quiz
         </div>
         <div className="flex-1 md:ml-8 max-w-sm ml-auto">
             <div className="flex justify-between text-xs font-semibold text-slate-200 mb-2 uppercase tracking-wide">
                 <span>Question {currentQuestion + 1} of {MOCK_QUIZ.length}</span>
             </div>
             <Progress value={progress} className="w-full h-2 bg-slate-800" />
         </div>
      </div>

      <motion.div 
        key={currentQuestion}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        <h2 className="text-2xl md:text-3xl font-medium text-white leading-relaxed font-serif mb-8 text-center sm:text-left">
          {question.question}
        </h2>

        <div className="space-y-4">
          {question.options.map((option, index) => {
            const isSelected = selectedOption === index;
            const isCorrect = isAnswered && index === question.correctAnswer;
            const isWrong = isAnswered && isSelected && index !== question.correctAnswer;
            
            let buttonClass = "w-full justify-start h-auto p-4 text-left border-2 text-base shadow-sm transition-all ";
            
            if (!isAnswered) {
                buttonClass += "bg-white/5 border-white/10 hover:border-cyan-500/50 hover:bg-white/10 text-slate-200";
            } else if (isCorrect) {
                buttonClass += "bg-emerald-500/10 border-emerald-500/50 text-emerald-100 ring-2 ring-emerald-500/20";
            } else if (isWrong) {
                buttonClass += "bg-rose-500/10 border-rose-500/50 text-rose-100";
            } else {
                buttonClass += "bg-white/5 border-white/10 text-slate-300 opacity-50";
            }

            return (
              <Button
                key={index}
                variant="outline"
                className={buttonClass}
                onClick={() => handleOptionSelect(index)}
              >
                <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-4">
                        <span className={`flex items-center justify-center w-8 h-8 rounded-md text-sm font-bold ${isAnswered ? (isCorrect || isWrong ? 'bg-transparent' : 'bg-white/10') : 'bg-white/10 text-slate-200'}`}>
                            {String.fromCharCode(65 + index)}
                        </span>
                        <span className="whitespace-normal leading-relaxed">{option}</span>
                    </div>
                    {isAnswered && isCorrect && <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />}
                    {isAnswered && isWrong && <XCircle className="w-6 h-6 text-rose-500 shrink-0" />}
                </div>
              </Button>
            );
          })}
        </div>

        <AnimatePresence>
          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, y: 10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              className="mt-8 overflow-hidden"
            >
              <Card className="bg-blue-500/5 border-blue-500/20 backdrop-blur-sm rounded-3xl">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                      <div className="p-2 bg-blue-500/20 rounded-full mt-1">
                          <CheckCircle2 className={`w-5 h-5 ${selectedOption === question.correctAnswer ? 'text-emerald-400' : 'text-cyan-400'}`} />
                      </div>
                      <div>
                          <h4 className="font-semibold text-white mb-2">
                              {selectedOption === question.correctAnswer ? 'Correct!' : 'Not quite.'}
                          </h4>
                          <p className="text-slate-300 leading-relaxed">
                            {question.explanation}
                          </p>
                      </div>
                  </div>
                  
                  <div className="mt-6 flex justify-end">
                    <Button onClick={handleNext} className="bg-white text-slate-950 hover:bg-slate-200">
                      {currentQuestion < MOCK_QUIZ.length - 1 ? 'Next Question' : 'View Results'} <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
