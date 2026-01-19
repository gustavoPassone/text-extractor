import React, { useCallback, useState } from 'react';
import { UploadIcon } from './Icons';

interface FileUploadProps {
  onFilesSelected: (files: File[]) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFilesSelected }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFilesSelected(Array.from(e.dataTransfer.files));
    }
  }, [onFilesSelected]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFilesSelected(Array.from(e.target.files));
    }
  }, [onFilesSelected]);

  return (
    <div className="flex flex-col items-center justify-center">
      <div 
        className={`
          w-full max-w-3xl h-96 rounded-[2rem] border-4 border-dashed transition-all duration-300 flex flex-col items-center justify-center cursor-pointer group relative overflow-hidden bg-white
          ${isDragging 
            ? 'border-indigo-500 bg-indigo-50/50 scale-[1.02] shadow-2xl shadow-indigo-100' 
            : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50 shadow-xl shadow-slate-200/50'
          }
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById('fileInput')?.click()}
      >
        <div className={`
          p-6 rounded-3xl mb-6 transition-all duration-300
          ${isDragging ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500'}
        `}>
          <UploadIcon className="w-12 h-12" />
        </div>
        
        <h2 className="text-2xl font-bold text-slate-800 mb-3 group-hover:text-indigo-900 transition-colors">
          Enviar Arquivos
        </h2>
        
        <p className="text-slate-500 mb-8 text-center px-4 leading-relaxed">
          Arraste e solte seus arquivos aqui<br/>
          ou clique para navegar em suas pastas.
        </p>

        <div className="flex items-center gap-3 text-sm font-medium text-slate-400 bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
          <span className="uppercase tracking-wide text-xs">Suporte</span>
          <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
          <span>JPG</span>
          <span>PNG</span>
          <span>PDF</span>
        </div>

        <button className="absolute bottom-8 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-indigo-200 hover:bg-indigo-700">
          Selecionar do Computador
        </button>

        <input 
          id="fileInput" 
          type="file" 
          multiple 
          className="hidden" 
          accept="image/*,.pdf"
          onChange={handleInputChange}
        />
      </div>
    </div>
  );
};

export default FileUpload;