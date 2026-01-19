import React from 'react';
import { ExtractedFile, LoadingStatus } from '../types';

interface ThumbnailStripProps {
  files: ExtractedFile[];
  activeFileId: string | null;
  onSelect: (id: string) => void;
}

const ThumbnailStrip: React.FC<ThumbnailStripProps> = ({ files, activeFileId, onSelect }) => {
  return (
    <div className="w-full h-32 px-6 py-4 overflow-x-auto custom-scrollbar">
      <div className="flex gap-4 h-full items-center min-w-min">
        {files.map((file) => (
          <button
            key={file.id}
            onClick={() => onSelect(file.id)}
            className={`
              relative group flex-shrink-0 w-20 h-24 rounded-xl overflow-hidden transition-all duration-300 transform
              ${activeFileId === file.id 
                ? 'ring-4 ring-indigo-500 ring-offset-2 scale-105 shadow-xl z-10' 
                : 'ring-1 ring-slate-200 hover:ring-indigo-300 hover:-translate-y-1 opacity-80 hover:opacity-100'
              }
            `}
          >
            {file.mimeType.includes('pdf') ? (
              <div className="w-full h-full bg-white flex flex-col items-center justify-center p-2">
                <div className="w-8 h-10 bg-red-500 rounded-sm mb-1 shadow-sm"></div>
                <span className="text-[10px] font-bold text-slate-600 uppercase">PDF</span>
              </div>
            ) : (
              <div className="w-full h-full bg-slate-100">
                <img 
                    src={file.previewUrl} 
                    alt="Thumbnail" 
                    className="w-full h-full object-cover" 
                />
              </div>
            )}
            
            {/* Status Indicators */}
            {file.status === LoadingStatus.LOADING && (
              <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] flex items-center justify-center">
                 <div className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
            {file.status === LoadingStatus.ERROR && (
              <div className="absolute inset-0 bg-red-500/90 flex items-center justify-center backdrop-blur-sm">
                 <span className="text-white font-bold text-lg">!</span>
              </div>
            )}
          </button>
        ))}
        
        {/* Spacer for end of list */}
        <div className="w-4"></div>
      </div>
    </div>
  );
};

export default ThumbnailStrip;