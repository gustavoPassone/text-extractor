export enum LoadingStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface ExtractedFile {
  id: string;
  file: File;
  previewUrl: string; // URL for blob
  text: string;
  status: LoadingStatus;
  errorMessage?: string;
  mimeType: string;
}

export type TextTransformType = 
  | 'uppercase' 
  | 'lowercase' 
  | 'capitalize' 
  | 'sentenceCase' 
  | 'removeLineBreaks'
  | 'removeExtraSpaces';
