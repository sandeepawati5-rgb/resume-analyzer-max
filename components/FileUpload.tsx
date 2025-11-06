
import React, { useState, useCallback } from 'react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  isLoading: boolean;
  onClear: () => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, selectedFile, isLoading, onClear }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileSelect(e.dataTransfer.files[0]);
      e.dataTransfer.clearData();
    }
  }, [onFileSelect]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };
  
  const openFileDialog = () => {
    // Trigger the hidden file input
    document.getElementById('resume-upload')?.click();
  }

  return (
    <div className="w-full text-center">
        {!selectedFile ? (
            <div
                onClick={openFileDialog}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                role="button"
                aria-label="File upload dropzone"
                tabIndex={0}
                onKeyPress={(e) => { if (e.key === 'Enter') openFileDialog() }}
                className={`w-full h-60 p-4 bg-slate-800 border-2 border-dashed ${isDragging ? 'border-sky-400 bg-slate-700/50' : 'border-slate-700'} rounded-lg text-slate-400 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-sky-500`}
            >
                <input
                    type="file"
                    id="resume-upload"
                    className="hidden"
                    onChange={handleFileChange}
                    accept=".txt,.md"
                    disabled={isLoading}
                />
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <p className="text-lg font-semibold">Drag & drop your resume here</p>
                <p>or <span className="text-sky-400 font-medium">browse files</span></p>
                <p className="text-xs mt-4 text-slate-500">Supported formats: .txt, .md</p>
            </div>
        ) : (
            <div className="w-full h-60 p-4 bg-slate-800 border-2 border-slate-700 rounded-lg flex flex-col items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-lg font-semibold text-slate-200 truncate max-w-full px-4" title={selectedFile.name}>{selectedFile.name}</p>
                <p className="text-sm text-slate-400">{(selectedFile.size / 1024).toFixed(2)} KB</p>
                <button 
                    onClick={onClear} 
                    disabled={isLoading}
                    className="mt-4 text-sm text-red-400 hover:text-red-300 disabled:opacity-50 transition-colors"
                    aria-label="Remove selected file"
                >
                    Remove file
                </button>
            </div>
        )}
    </div>
  );
};

export default FileUpload;
