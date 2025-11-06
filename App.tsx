
import React, { useState } from 'react';
import AnalysisResult from './components/AnalysisResult';
import Loader from './components/Loader';
import { analyzeResume } from './services/geminiService';
import { ATSReport } from './types';
import FileUpload from './components/FileUpload';


function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [analysisResult, setAnalysisResult] = useState<ATSReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (file: File) => {
    // Basic validation
    if (file.size > 2 * 1024 * 1024) { // 2MB
      setError("File size exceeds 2MB. Please upload a smaller file.");
      return;
    }
    const allowedExtensions = ['.txt', '.md'];
    const fileExtension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
    if (!allowedExtensions.includes(fileExtension)) {
      setError("Invalid file type. Please upload a .txt or .md file.");
      return;
    }

    setSelectedFile(file);
    setAnalysisResult(null);
    setError(null);
  };

  const handleClearFile = () => {
    setSelectedFile(null);
  };

  const readFileAsText = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error("Failed to read the file."));
      reader.readAsText(file);
    });
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const resumeText = await readFileAsText(selectedFile);
       if (!resumeText.trim()) {
        throw new Error("The selected file is empty or could not be read.");
      }
      const result = await analyzeResume(resumeText);
      setAnalysisResult(result);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
            ATS Resume Analyzer
          </h1>
          <p className="mt-4 text-lg text-slate-400">
            Upload your resume file to get an instant, AI-powered analysis.
          </p>
        </header>

        <main className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 md:p-8 shadow-2xl shadow-slate-950/50">
          <div className="max-w-2xl mx-auto flex flex-col items-center space-y-6">
            {!analysisResult && !isLoading && !error && (
              <div className="w-full flex flex-col items-center space-y-4">
                <FileUpload
                  onFileSelect={handleFileSelect}
                  selectedFile={selectedFile}
                  isLoading={isLoading}
                  onClear={handleClearFile}
                />
                 <button
                    onClick={handleAnalyze}
                    disabled={isLoading || !selectedFile}
                    className="w-full bg-sky-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-sky-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2"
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
            )}
            
            {isLoading && <Loader />}
            
            {error && (
              <div className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg border border-red-700 w-full">
                <p className="font-semibold">An Error Occurred</p>
                <p className="text-sm">{error}</p>
                <button
                    onClick={() => {
                        setError(null);
                        setSelectedFile(null);
                    }}
                    className="mt-4 bg-sky-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-sky-500 transition-colors"
                >
                    Try Again
                </button>
              </div>
            )}
            
            {analysisResult && (
              <>
                <AnalysisResult result={analysisResult} />
                <button
                  onClick={() => {
                      setAnalysisResult(null);
                      setSelectedFile(null);
                  }}
                  className="w-full max-w-sm bg-slate-700 text-white font-semibold py-3 px-6 rounded-lg hover:bg-slate-600 transition-colors duration-300"
                >
                  Analyze Another Resume
                </button>
              </>
            )}
          </div>
        </main>

        <footer className="text-center mt-10 text-slate-500 text-sm">
          <p>Powered by Google Gemini. For educational and demonstrative purposes only.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
