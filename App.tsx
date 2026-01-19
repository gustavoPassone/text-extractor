import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import Workspace from './components/Workspace';
import { ExtractedFile, LoadingStatus } from './types';
import { fileToBase64, generateId } from './utils/fileUtils';
import { extractText } from './services/ocr';

const App: React.FC = () => {
  const [files, setFiles] = useState<ExtractedFile[]>([]);
  const [view, setView] = useState<'upload' | 'workspace'>('upload');

  const processFile = async (fileObj: File, id: string) => {
    try {
      const base64 = await fileToBase64(fileObj);
      // Pass the file object itself so we can check types in the service if needed,
      // though we primarily use the base64/buffer logic.
      const text = await extractText(fileObj, base64);
      
      setFiles((prev) => 
        prev.map((f) => 
          f.id === id 
            ? { ...f, text, status: LoadingStatus.SUCCESS } 
            : f
        )
      );
    } catch (error) {
      setFiles((prev) => 
        prev.map((f) => 
          f.id === id 
            ? { ...f, status: LoadingStatus.ERROR, errorMessage: "Falha ao extrair texto" } 
            : f
        )
      );
    }
  };

  const handleFilesSelected = (selectedFiles: File[]) => {
    const newFiles: ExtractedFile[] = selectedFiles.map((file) => ({
      id: generateId(),
      file,
      previewUrl: URL.createObjectURL(file),
      text: '',
      status: LoadingStatus.LOADING,
      mimeType: file.type
    }));

    setFiles((prev) => [...prev, ...newFiles]);
    setView('workspace');

    // Trigger processing for each file
    newFiles.forEach((f) => processFile(f.file, f.id));
  };

  const handleRetry = (id: string) => {
    const fileToRetry = files.find(f => f.id === id);
    if (fileToRetry) {
      setFiles(prev => prev.map(f => f.id === id ? { ...f, status: LoadingStatus.LOADING, errorMessage: undefined } : f));
      processFile(fileToRetry.file, id);
    }
  };

  const handleFinalize = () => {
    // Cleanup URLs to avoid memory leaks
    files.forEach(f => URL.revokeObjectURL(f.previewUrl));
    setFiles([]);
    setView('upload');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-700 antialiased custom-scrollbar">
      {view === 'upload' ? (
        <div className="container mx-auto px-4 py-20 max-w-5xl">
           <header className="text-center mb-16 space-y-4">
             <div className="inline-flex items-center justify-center p-4 bg-white rounded-2xl shadow-sm mb-4 ring-1 ring-slate-200">
                <span className="text-3xl">📄</span>
             </div>
             <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight">
               Extrator de Texto <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">OCR</span>
             </h1>
             <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
               Converta imagens e PDFs em texto editável instantaneamente, direto no seu navegador.
             </p>
           </header>
           <FileUpload onFilesSelected={handleFilesSelected} />
        </div>
      ) : (
        <Workspace 
          files={files} 
          setFiles={setFiles} 
          onFinalize={handleFinalize}
          retryFile={handleRetry}
        />
      )}
    </div>
  );
};

export default App;