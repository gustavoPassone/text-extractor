import React from 'react';
import { TextTransformType } from '../types';
import { TypeIcon, CopyIcon, CheckIcon } from './Icons';

interface TextToolsProps {
  onTransform: (type: TextTransformType) => void;
  onCopy: () => void;
  copied: boolean;
  hasSelection: boolean;
}

const TextTools: React.FC<TextToolsProps> = ({ onTransform, onCopy, copied, hasSelection }) => {
  return (
    <div className="w-full h-full flex flex-col bg-slate-50/50">
      <div className="p-6 pb-2">
        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-2">
          <div className="p-1.5 bg-indigo-100 rounded-md">
             <TypeIcon className="w-4 h-4 text-indigo-600" />
          </div>
          Ferramentas
        </h3>
        <p className="text-xs font-medium text-slate-400 pl-1">
          {hasSelection ? 'Editando seleção' : 'Editando tudo'}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
        <div className="space-y-3">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Maiúsculas/Minúsculas</label>
          <div className="space-y-2">
            <button onClick={() => onTransform('uppercase')} className="w-full text-left px-4 py-3 text-sm bg-white hover:bg-white hover:shadow-md hover:border-indigo-200 text-slate-600 hover:text-indigo-600 font-medium rounded-xl border border-slate-200 transition-all duration-200">
              MAIÚSCULAS
            </button>
            <button onClick={() => onTransform('lowercase')} className="w-full text-left px-4 py-3 text-sm bg-white hover:bg-white hover:shadow-md hover:border-indigo-200 text-slate-600 hover:text-indigo-600 font-medium rounded-xl border border-slate-200 transition-all duration-200">
              minúsculas
            </button>
            <button onClick={() => onTransform('capitalize')} className="w-full text-left px-4 py-3 text-sm bg-white hover:bg-white hover:shadow-md hover:border-indigo-200 text-slate-600 hover:text-indigo-600 font-medium rounded-xl border border-slate-200 transition-all duration-200">
              Primeira Letra Maiúscula
            </button>
            <button onClick={() => onTransform('sentenceCase')} className="w-full text-left px-4 py-3 text-sm bg-white hover:bg-white hover:shadow-md hover:border-indigo-200 text-slate-600 hover:text-indigo-600 font-medium rounded-xl border border-slate-200 transition-all duration-200">
              Formato de frase
            </button>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Formatação</label>
          <div className="space-y-2">
            <button onClick={() => onTransform('removeLineBreaks')} className="w-full text-left px-4 py-3 text-sm bg-white hover:bg-white hover:shadow-md hover:border-indigo-200 text-slate-600 hover:text-indigo-600 font-medium rounded-xl border border-slate-200 transition-all duration-200">
              Remover Quebras de Linha
            </button>
            <button onClick={() => onTransform('removeExtraSpaces')} className="w-full text-left px-4 py-3 text-sm bg-white hover:bg-white hover:shadow-md hover:border-indigo-200 text-slate-600 hover:text-indigo-600 font-medium rounded-xl border border-slate-200 transition-all duration-200">
              Limpar Espaços Extras
            </button>
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-slate-200 bg-white">
         <button 
          onClick={onCopy}
          className={`
            w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg active:scale-95
            ${copied 
                ? 'bg-green-500 text-white shadow-green-200' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200'
            }
          `}
        >
          {copied ? <CheckIcon className="w-5 h-5" /> : <CopyIcon className="w-5 h-5" />}
          {copied ? 'Copiado!' : 'Copiar Texto'}
        </button>
      </div>
    </div>
  );
};

export default TextTools;