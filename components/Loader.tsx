
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 border-4 border-slate-500 border-t-sky-400 rounded-full animate-spin"></div>
        <p className="text-sky-300 text-lg">Analyzing your resume...</p>
    </div>
  );
};

export default Loader;
