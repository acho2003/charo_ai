import { motion } from 'motion/react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Download, Share2, Languages, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SummariesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Bhutanese History: Unification and Governance</h1>
          <p className="text-slate-200">Generated from "Bhutan_History_Lec1.pdf" • 5 min read</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline" className="full sm:w-auto bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white">
            <Languages className="w-4 h-4 mr-2" />
            Translate
          </Button>
          <Button variant="outline" className="w-full sm:w-auto bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white">
            <Download className="w-4 h-4 mr-2" />
            Save Offline
          </Button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <Card className="bg-white/5 border-white/10 rounded-3xl backdrop-blur-md overflow-hidden">
          <div className="bg-blue-500/10 border-b border-blue-500/20 px-6 py-4 flex items-center justify-between">
             <h2 className="text-lg font-semibold text-blue-100 flex items-center gap-2">
                 <FileText className="w-5 h-5 text-blue-400" />
                 AI Executive Summary
             </h2>
             <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full border border-blue-500/30 uppercase tracking-wider font-bold">Key Concepts</span>
          </div>
          <CardContent className="p-6 md:p-8 prose prose-invert max-w-none prose-p:leading-relaxed prose-p:text-slate-300 prose-headings:text-white">
            <h3 className="text-xl font-medium mb-4">1. Unification by Zhabdrung Ngawang Namgyal</h3>
            <p className="mb-6">
              In the early 17th century, Zhabdrung Ngawang Namgyal arrived in Bhutan from Tibet. He unified the various warring valley principalities into a single nation-state and established a distinct Bhutanese identity.
            </p>

            <h3 className="text-xl font-medium mb-4">2. The Chhoe-sid Nyis (Dual System)</h3>
            <p className="mb-4">The Zhabdrung established a dual system of government consisting of:</p>
            <ul className="list-disc pl-6 mb-6 text-slate-300 space-y-2">
              <li><strong className="text-white">Druk Desi:</strong> The temporal or secular leader who handled administrative and political affairs.</li>
              <li><strong className="text-white">Je Khenpo:</strong> The spiritual leader who managed the central monk body and religious matters.</li>
            </ul>

            <h3 className="text-xl font-medium mb-4">3. Establishment of the Monarchy (1907)</h3>
            <p className="mb-6">
              The establishment of the First hereditary Monarchy in 1907 with Gongsar Ugyen Wangchuck marked a major turning point, bringing stability and modernization to Bhutan after centuries of internal strife.
            </p>

            <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-2xl mt-8">
              <h4 className="text-purple-300 font-semibold mb-2">AI Keyword Extraction</h4>
              <div className="flex flex-wrap gap-2">
                 {['Zhabdrung', 'Dzong', 'Chhoe-sid Nyis', 'Je Khenpo', 'Wangchuck Dynasty'].map(keyword => (
                   <span key={keyword} className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-sm text-slate-300">
                     {keyword}
                   </span>
                 ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid sm:grid-cols-2 gap-4">
          <Link to="/flashcards" className="block">
             <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors backdrop-blur-md rounded-3xl h-full">
               <CardContent className="p-6 flex items-start gap-4">
                 <div className="bg-cyan-500/20 p-3 rounded-xl border border-cyan-500/30">
                    <BookOpen className="w-6 h-6 text-cyan-400" />
                 </div>
                 <div>
                   <h3 className="font-semibold text-white mb-1">Practice Flashcards</h3>
                   <p className="text-sm text-slate-200">12 terms generated from this summary</p>
                 </div>
               </CardContent>
             </Card>
          </Link>
          <Link to="/quiz" className="block">
             <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors backdrop-blur-md rounded-3xl h-full">
               <CardContent className="p-6 flex items-start gap-4">
                 <div className="bg-fuchsia-500/20 p-3 rounded-xl border border-fuchsia-500/30">
                    <FileText className="w-6 h-6 text-fuchsia-400" />
                 </div>
                 <div>
                   <h3 className="font-semibold text-white mb-1">Take the Quiz</h3>
                   <p className="text-sm text-slate-200">Test your knowledge with 10 questions</p>
                 </div>
               </CardContent>
             </Card>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
