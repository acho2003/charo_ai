import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { UploadCloud, FileText, CheckCircle2, ChevronRight, Loader2, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function UploadPage() {
  const [isHovering, setIsHovering] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsHovering(true);
  };

  const handleDragLeave = () => {
    setIsHovering(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsHovering(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleProcess = () => {
    if (!file) return;
    setIsProcessing(true);
    // Simulate AI processing
    setTimeout(() => {
      setIsProcessing(false);
      navigate('/summaries'); // Go to summaries after processing
    }, 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-3">Add Study Materials</h1>
        <p className="text-slate-200 text-lg">Upload notes, PDFs, or PPTs. Our AI will analyze them to create summaries, flashcards, and quizzes.</p>
      </div>

      <div 
        className={`relative border border-dashed rounded-3xl p-12 transition-all duration-300 ease-in-out text-center 
          ${isHovering ? 'border-blue-500 bg-blue-500/10' : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'}
          ${file && !isProcessing ? 'border-cyan-500/50 bg-cyan-500/5' : ''}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input 
          type="file" 
          className="hidden" 
          ref={fileInputRef} 
          onChange={handleFileSelect}
          accept=".pdf,.txt,.docx"
        />

        {isProcessing ? (
          <div className="flex flex-col items-center py-8">
            <div className="w-20 h-20 mb-6 bg-blue-500/20 rounded-full flex items-center justify-center border border-blue-500/30">
              <Sparkles className="w-10 h-10 text-cyan-400 animate-pulse" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">AI is analyzing your notes...</h3>
            <p className="text-slate-200 mb-8 max-w-md">Extracting key concepts, generating flashcards, and preparing quiz questions.</p>
            <Loader2 className="w-8 h-8 text-cyan-500 animate-spin" />
          </div>
        ) : file ? (
          <div className="flex flex-col items-center py-8">
            <div className="w-20 h-20 mb-6 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
              <FileText className="w-10 h-10 text-cyan-400" />
            </div>
            <h3 className="text-xl font-medium text-white mb-2">{file.name}</h3>
            <p className="text-slate-200 mb-8">{(file.size / 1024 / 1024).toFixed(2)} MB PDF Document</p>
            
            <div className="flex gap-4">
              <Button variant="outline" onClick={() => setFile(null)} className="bg-white/5 border-white/10 text-white hover:bg-white/10">
                Cancel
              </Button>
              <Button onClick={handleProcess} className="bg-gradient-to-r from-blue-600 to-indigo-600 border border-transparent shadow-lg shadow-blue-900/20 px-8 text-white hover:opacity-90 transition-all font-bold">
                Analyze with AI Charo <Sparkles className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center py-12">
            <div className="w-24 h-24 mb-6 bg-white/5 rounded-full flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
              <UploadCloud className="w-12 h-12 text-slate-200" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Drag & Drop your files here</h3>
            <p className="text-slate-200 mb-8">Supports PDF, DOCX, and TXT files up to 50MB.</p>
            
            <Button onClick={() => fileInputRef.current?.click()} className="bg-white text-slate-900 hover:bg-slate-200">
              Select File from Computer
            </Button>
          </div>
        )}
      </div>

      {!isProcessing && !file && (
        <div className="mt-12 text-center text-slate-300">
          <p className="text-sm">Or paste text directly or submit a website URL (Coming Soon)</p>
        </div>
      )}
    </div>
  );
}
