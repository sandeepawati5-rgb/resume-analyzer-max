import React from 'react';
import { ATSReport } from '../types';
import ScoreCircle from './ScoreCircle';

interface AnalysisResultProps {
  result: ATSReport;
}

// Fix: Changed icon prop type from JSX.Element to React.ReactNode to resolve TypeScript error.
const InfoCard: React.FC<{ title: string; children: React.ReactNode, icon: React.ReactNode }> = ({ title, children, icon }) => (
  <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
    <div className="flex items-center mb-3">
        {icon}
        <h3 className="text-xl font-semibold text-white ml-3">{title}</h3>
    </div>
    <div className="text-slate-300">{children}</div>
  </div>
);

const AnalysisResult: React.FC<AnalysisResultProps> = ({ result }) => {
  return (
    <div className="w-full space-y-6 animate-fade-in">
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 flex flex-col md:flex-row items-center gap-6">
        <ScoreCircle score={result.score} />
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-bold text-white mb-2">Analysis Complete</h2>
          <p className="text-slate-300">{result.feedback}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <InfoCard title="Strengths" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.085a2 2 0 00-1.736.93L5.5 8m7 2H5.5" /></svg>}>
            <p>{result.strengths}</p>
        </InfoCard>
         <InfoCard title="Weaknesses" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.738 3h4.017c.163 0 .326.02.485.06L17 4m-7 10v5a2 2 0 002 2h.085a2 2 0 001.736-.93l2.5-4.5M10 14H18.5" /></svg>}>
            <p>{result.weaknesses}</p>
        </InfoCard>
      </div>

      <div>
        <InfoCard title="Missing Keywords" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}>
            {result.missing_keywords && result.missing_keywords.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                {result.missing_keywords.map((keyword, index) => (
                    <span key={index} className="bg-slate-700 text-sky-300 text-sm font-medium px-3 py-1 rounded-full">
                    {keyword}
                    </span>
                ))}
                </div>
            ) : (
                <p>No critical keywords seem to be missing. Good job!</p>
            )}
        </InfoCard>
      </div>
    </div>
  );
};

export default AnalysisResult;
