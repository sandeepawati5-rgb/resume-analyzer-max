
import React from 'react';

interface ScoreCircleProps {
  score: number;
}

const ScoreCircle: React.FC<ScoreCircleProps> = ({ score }) => {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getScoreColor = (s: number) => {
    if (s < 50) return 'text-red-400';
    if (s < 80) return 'text-yellow-400';
    return 'text-green-400';
  };
  
  const getStrokeColor = (s: number) => {
    if (s < 50) return 'stroke-red-500';
    if (s < 80) return 'stroke-yellow-500';
    return 'stroke-green-500';
  };

  return (
    <div className="relative flex items-center justify-center">
      <svg className="transform -rotate-90" width="160" height="160">
        <circle
          className="text-slate-700"
          strokeWidth="10"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="80"
          cy="80"
        />
        <circle
          className={`${getStrokeColor(score)} transition-all duration-1000 ease-in-out`}
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="80"
          cy="80"
        />
      </svg>
      <div className={`absolute flex flex-col items-center justify-center ${getScoreColor(score)}`}>
        <span className="text-5xl font-bold">{score}</span>
        <span className="text-sm font-medium text-slate-400">ATS Score</span>
      </div>
    </div>
  );
};

export default ScoreCircle;
