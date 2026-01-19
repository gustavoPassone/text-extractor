import React, { useState, useEffect, useRef } from 'react';
import { ExtractedFile, LoadingStatus, TextTransformType } from '../types';
import ThumbnailStrip from './ThumbnailStrip';
import TextTools from './TextTools';
import { RefreshIcon, TrashIcon } from './Icons';

interface WorkspaceProps {
  files: ExtractedFile[];
  setFiles: React.Dispatch<React.SetStateAction<ExtractedFile[]>>;
  onFinalize: () => void;
  retryFile: (id: string) => void;
}

const Workspace: React.FC<WorkspaceProps> = ({ files, setFiles, onFinalize, retryFile }) => {
  const [activeFileId, setActiveFileId] = useState<string | null>(files[0]?.id || null);
  const [copied, setCopied] = useState(false);
  const [selectionRange, setSelectionRange] = useState<{ start: number; end: number } | null>(null);
  
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const activeFile = files.find(f => f.id === activeFileId);

  useEffect(() => {
    // Reset selection when changing files
    setSelectionRange(null);
    if (textareaRef.current) {
        textareaRef.current.scrollTop = 0;
    }
  }, [activeFileId]);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!activeFile) return;
    const newText = e.target.value;
    updateFileText(activeFile.id, newText);
  };

  const updateFileText = (id: string, text: string) => {
    setFiles(prev => prev.map(f => f.id === id ? { ...f, text } : f));
  };

  const handleSelect = (e: React.SyntheticEvent<HTMLTextAreaElement>) => {
    const target = e.currentTarget;
    if (target.selectionStart !== target.selectionEnd) {
      setSelectionRange({ start: target.selectionStart, end: target.selectionEnd });
    } else {
      setSelectionRange(null);
    }
  };

  const applyTransform = (type: TextTransformType) => {
    if (!activeFile) return;
    
    let text = activeFile.text;
    let start = 0;
    let end = text.length;
    let textToTransform = text;

    // Use selection if available
    if (selectionRange) {
      start = selectionRange.start;
      end = selectionRange.end;
      textToTransform = text.substring(start, end);
    }

    let transformedText = textToTransform;

    switch (type) {
      case 'uppercase':
        transformedText = textToTransform.toUpperCase();
        break;
      case 'lowercase':
        transformedText = textToTransform.toLowerCase();
        break;
      case 'capitalize':
        transformedText = textToTransform.replace(/\b\w/g, l => l.toUpperCase());
        break;
      case 'sentenceCase':
         transformedText = textToTransform.toLowerCase().replace(/(^\s*\w|[\.\!\?]\s*\w)/g, c => c.toUpperCase());
        break;
      case 'removeLineBreaks':
        transformedText = textToTransform.replace(/\n/g, ' ');
        break;
      case 'removeExtraSpaces':
        transformedText = textToTransform.replace(/\s+/g, ' ').trim();
        break;
    }

    const newFullText = text.substring(0, start) + transformedText + text.substring(end);
    updateFileText(activeFile.id, newFullText);
  };

  const copyToClipboard = async () => {
    if (!activeFile) return;
    try {
      await navigator.clipboard.writeText(activeFile.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  if (!activeFile) return null;

  return (
    <div className="flex flex-col h-screen bg-slate-50 overflow-hidden">
      {/* Top Bar */}
      <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/60 flex items-center justify-between px-8 shadow-sm z-20 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-200">
            AI
          </div>
          <h1 className="font-bold text-slate-800 text-lg tracking-tight">Editor de Texto</h1>
        </div>
        <button 
          onClick={onFinalize}
          className="flex items-center gap-2 px-5 py-2 bg-red-50 text-red-600 border border-red-100 rounded-xl text-sm font-semibold hover:bg-red-100 hover:text-red-700 transition-all active:scale-95"
        >
          <TrashIcon className="w-4 h-4" /> Finalizar e Limpar
        </button>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left: Preview */}
        <div className="flex-1 bg-zinc-900 p-8 flex items-center justify-center relative overflow-hidden group">
            {/* Background pattern for style */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" 
                style={{ backgroundImage: 'radial-gradient(#6366f1 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
            </div>

           <div className="w-full h-full flex items-center justify-center relative z-10">
             {activeFile.mimeType.includes('pdf') ? (
               <object 
                  data={activeFile.previewUrl} 
                  type="application/pdf"
                  className="w-full h-full bg-white shadow-2xl rounded-xl"
               >
                 <div className="w-full h-full flex flex-col items-center justify-center text-white p-4 text-center">
                    <p className="mb-2 text-zinc-400">Não foi possível exibir a prévia do PDF.</p>
                    <a href={activeFile.previewUrl} target="_blank" rel="noreferrer" className="text-indigo-400 underline hover:text-indigo-300">
                      Abrir PDF em nova aba
                    </a>
                 </div>
               </object>
             ) : (
               <img 
                src={activeFile.previewUrl} 
                className="max-w-full max-h-full object-contain shadow-2xl rounded-lg ring-1 ring-white/10"
                alt="Active file" 
               />
             )}
           </div>
        </div>

        {/* Center: Editor */}
        <div className="flex-[1.2] bg-white border-l border-slate-200 flex flex-col relative shadow-xl z-10">
           {activeFile.status === LoadingStatus.LOADING ? (
             <div className="absolute inset-0 z-20 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center">
                <div className="relative w-16 h-16 mb-6">
                    <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="text-slate-600 font-medium animate-pulse">Extraindo texto inteligente...</p>
             </div>
           ) : activeFile.status === LoadingStatus.ERROR ? (
             <div className="absolute inset-0 z-20 bg-white flex flex-col items-center justify-center text-center p-8">
                <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-6 ring-4 ring-red-50/50">
                  <span className="text-3xl text-red-500">⚠️</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Falha na Extração</h3>
                <p className="text-slate-500 mb-8 max-w-md mx-auto leading-relaxed">{activeFile.errorMessage || "Não foi possível ler o texto deste arquivo."}</p>
                <button 
                  onClick={() => retryFile(activeFile.id)}
                  className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95"
                >
                  <RefreshIcon className="w-5 h-5" /> Tentar Novamente
                </button>
             </div>
           ) : null}

           <div className="flex-1 relative overflow-hidden">
                <textarea
                    ref={textareaRef}
                    className="w-full h-full p-10 resize-none focus:outline-none text-slate-800 font-mono text-base leading-loose selection:bg-indigo-100 selection:text-indigo-900"
                    value={activeFile.text}
                    onChange={handleTextChange}
                    onSelect={handleSelect}
                    placeholder="O texto extraído aparecerá aqui..."
                    spellCheck={false}
                />
           </div>
        </div>

        {/* Right: Toolbar */}
        <div className="w-80 flex-shrink-0 z-20 bg-white border-l border-slate-100">
           <TextTools 
             onTransform={applyTransform} 
             onCopy={copyToClipboard}
             copied={copied}
             hasSelection={!!selectionRange}
           />
        </div>
      </div>

      {/* Bottom: Thumbnails */}
      <div className="shrink-0 bg-white border-t border-slate-200 z-30 relative">
        <ThumbnailStrip 
            files={files} 
            activeFileId={activeFileId} 
            onSelect={setActiveFileId} 
        />
      </div>
    </div>
  );
};

export default Workspace;