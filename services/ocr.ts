import { createWorker } from 'tesseract.js';
import * as pdfjsLib from 'pdfjs-dist';

// Configure PDF.js worker
// Must match the version in importmap exactly
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://esm.sh/pdfjs-dist@4.0.379/build/pdf.worker.min.mjs';

export const extractText = async (file: File, base64Data: string): Promise<string> => {
  const mimeType = file.type;

  try {
    if (mimeType === 'application/pdf') {
      return await extractTextFromPdf(base64Data);
    } else if (mimeType.startsWith('image/')) {
      return await extractTextFromImage(base64Data, mimeType);
    }
    return "Formato de arquivo não suportado.";
  } catch (error) {
    console.error("Erro na extração:", error);
    throw new Error("Falha ao processar o arquivo. Verifique se o arquivo é válido.");
  }
};

const extractTextFromImage = async (base64Data: string, mimeType: string): Promise<string> => {
  const image = `data:${mimeType};base64,${base64Data}`; 
  
  // Initialize worker for Portuguese and English
  const worker = await createWorker('por+eng');
  
  const ret = await worker.recognize(image);
  await worker.terminate();
  
  return ret.data.text;
};

const extractTextFromPdf = async (base64Data: string): Promise<string> => {
  // Convert base64 to Uint8Array for PDF.js
  const binaryString = window.atob(base64Data);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }

  const loadingTask = pdfjsLib.getDocument({ data: bytes });
  const pdf = await loadingTask.promise;
  
  let fullText = '';
  
  // Iterate over all pages
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    
    // Simple layout preservation
    let lastY = -1;
    let pageText = '';
    
    for (const item of textContent.items) {
      if ('str' in item) {
        const transform = item.transform;
        const y = transform[5]; // Y coordinate in PDF matrix
        
        // Add new line if Y position changes significantly
        if (lastY !== -1 && Math.abs(y - lastY) > 5) {
             pageText += '\n';
        } else if (pageText.length > 0 && !pageText.endsWith('\n')) {
             pageText += ' ';
        }
        
        pageText += item.str;
        lastY = y;
      }
    }
    
    fullText += pageText + '\n\n';
  }

  return fullText.trim();
};