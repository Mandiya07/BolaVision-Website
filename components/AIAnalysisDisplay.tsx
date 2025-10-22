
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

interface AIAnalysisDisplayProps {
  text: string;
}

const AIAnalysisDisplay: React.FC<AIAnalysisDisplayProps> = ({ text }) => {
  return (
    <div className="bg-bolavision-grey border-2 border-bolavision-gold/30 rounded-lg shadow-2xl p-8">
      <div className="flex items-center gap-4 mb-6">
        <SparklesIcon className="w-10 h-10 text-bolavision-gold flex-shrink-0" />
        <div>
            <h2 className="text-3xl font-black tracking-tight text-white">AI Pundit Analysis</h2>
            <p className="text-sm text-gray-400">Powered by Gemini</p>
        </div>
      </div>
      
      <div className="prose prose-invert prose-lg max-w-none text-gray-300 leading-relaxed space-y-4">
        {text.split('\n').map((paragraph, index) => (
          paragraph.trim() && <p key={index}>{paragraph.trim()}</p>
        ))}
      </div>
    </div>
  );
};

export default AIAnalysisDisplay;
