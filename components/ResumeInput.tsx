
import React from 'react';

interface ResumeInputProps {
  resumeText: string;
  setResumeText: (text: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
  onUseSample: () => void;
}

const ResumeInput: React.FC<ResumeInputProps> = ({ resumeText, setResumeText, onAnalyze, isLoading, onUseSample }) => {
  return (
    <div className="w-full">
      <div className="relative">
        <textarea
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
          placeholder="Paste your resume text here..."
          className="w-full h-80 p-4 bg-slate-800 border-2 border-slate-700 rounded-lg text-slate-300 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors duration-300 resize-none"
          disabled={isLoading}
        />
        <button
          onClick={onUseSample}
          className="absolute top-3 right-3 text-xs text-sky-400 hover:text-sky-300 transition-colors"
        >
          Use Sample
        </button>
      </div>
      <button
        onClick={onAnalyze}
        disabled={isLoading || !resumeText.trim()}
        className="mt-4 w-full bg-sky-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-sky-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Analyzing...</span>
          </>
        ) : (
          <span>Analyze Resume</span>
        )}
      </button>
    </div>
  );
};

export default ResumeInput;
