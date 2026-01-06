
import React, { useState } from 'react';
import { UploadZone } from './components/UploadZone';
import { Button } from './components/Button';
import { geminiService } from './services/geminiService';
import { ConversionMode, IllustrationResult, ProcessingState } from './types';

const App: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<IllustrationResult | null>(null);
  const [isTransparent, setIsTransparent] = useState<boolean>(false);
  const [status, setStatus] = useState<ProcessingState>({
    isUploading: false,
    isProcessing: false,
    error: null,
    progressMessage: ''
  });

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setResult(null);
    setStatus({ ...status, error: null });
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64String = reader.result?.toString().split(',')[1];
        resolve(base64String || '');
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleConvert = async (mode: ConversionMode) => {
    if (!selectedFile) return;

    setStatus({
      ...status,
      isProcessing: true,
      progressMessage: mode === ConversionMode.FLAT ? 'MEMPROSES FLAT...' : 'MEMPROSES DRAMATIC...',
      error: null
    });

    try {
      const base64Data = await fileToBase64(selectedFile);
      const output = await geminiService.convertToIllustration(
        base64Data, 
        mode, 
        selectedFile.type,
        isTransparent
      );
      setResult(output);
    } catch (err: any) {
      setStatus(prev => ({ ...prev, error: err.message }));
    } finally {
      setStatus(prev => ({ ...prev, isProcessing: false, progressMessage: '' }));
    }
  };

  const handleDownload = () => {
    if (!result) return;
    const link = document.createElement('a');
    link.href = result.imageUrl;
    link.download = `STUDIOKARTUN_${result.mode}_${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setResult(null);
    setStatus({
      isUploading: false,
      isProcessing: false,
      error: null,
      progressMessage: ''
    });
  };

  const handleClearResult = () => {
    setResult(null);
    setStatus(prev => ({ ...prev, error: null }));
  };

  return (
    <div className="min-h-screen bg-[#fafafa] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header Minimalis */}
        <header className="flex flex-col items-center mb-16 text-center">
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase">STUDIO KARTUN</h1>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.2em] mt-2">Pram's Project</p>
          <div className="h-1 w-16 bg-black mt-4"></div>
        </header>

        {/* Studio Workspace */}
        <div className="bg-white rounded-[40px] shadow-[0_40px_80px_-24px_rgba(0,0,0,0.04)] border border-gray-100 p-8 md:p-14 overflow-hidden">
          {!selectedFile ? (
            <div className="max-w-xl mx-auto py-16 text-center">
              <UploadZone onFileSelect={handleFileSelect} />
              <div className="mt-8 space-y-2">
                <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">
                  Maksimal 100MB • Mesin Ilustrasi AI
                </p>
                <p className="text-gray-300 text-[9px] font-bold uppercase tracking-[0.1em]">
                  Foto buram & resolusi rendah tetap bisa dikonversi
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-16">
              {/* Dual Window Comparison */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Jendela Input */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between px-2 h-8">
                    <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Foto Asli</span>
                    <button 
                      onClick={handleReset} 
                      className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-600 rounded-full text-[10px] font-black text-gray-900 uppercase tracking-widest hover:bg-gray-50 transition-all active:scale-95"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
                        <path d="M3 3v5h5"/>
                        <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/>
                        <path d="M16 21h5v-5"/>
                      </svg>
                      Buat Baru
                    </button>
                  </div>
                  <div className="aspect-square bg-gray-50 rounded-[32px] overflow-hidden border border-gray-100 flex items-center justify-center p-8">
                    <img 
                      src={previewUrl!} 
                      alt="Original" 
                      className="max-w-full max-h-full object-contain rounded-xl" 
                    />
                  </div>
                </div>

                {/* Jendela Output */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between px-2 h-8">
                    <span className="text-[10px] font-black text-black uppercase tracking-widest">Hasil Kartun</span>
                    {result && (
                      <button 
                        onClick={handleClearResult} 
                        className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-600 rounded-full text-[10px] font-black text-gray-900 uppercase tracking-widest hover:bg-gray-50 transition-all active:scale-95"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0"/>
                          <path d="m15 9-6 6"/>
                          <path d="m9 9 6 6"/>
                        </svg>
                        Batal
                      </button>
                    )}
                  </div>
                  <div className="relative aspect-square bg-[#fcfcfd] rounded-[32px] overflow-hidden border border-gray-100 flex items-center justify-center p-8">
                    {result ? (
                      <img 
                        src={result.imageUrl} 
                        alt="Result" 
                        className="max-w-full max-h-full object-contain animate-in fade-in duration-700" 
                      />
                    ) : (
                      <div className="text-center w-full px-8">
                        {status.isProcessing ? (
                          <div className="flex flex-col items-center">
                            <div className="w-12 h-12 border-[3px] border-black border-t-transparent rounded-full animate-spin mb-6"></div>
                            <h3 className="text-black font-black text-sm uppercase tracking-widest">{status.progressMessage}</h3>
                          </div>
                        ) : (
                          <div className="text-gray-200">
                             <p className="text-[10px] font-black tracking-[0.3em] uppercase">Pilih Gaya Di Bawah</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  
                  {result && (
                    <div className="flex justify-end px-2">
                      <button 
                        onClick={handleDownload}
                        className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-600 rounded-full text-[10px] font-black text-gray-900 uppercase tracking-widest bg-white hover:bg-gray-50 transition-all active:scale-95"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                          <polyline points="7 10 12 15 17 10"/>
                          <line x1="12" y1="15" x2="12" y2="3"/>
                        </svg>
                        Unduh
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex flex-col items-center gap-12">
                
                {/* Transparency Toggle */}
                <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setIsTransparent(!isTransparent)}>
                  <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${isTransparent ? 'bg-black' : 'bg-gray-200'}`}>
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform duration-300 ${isTransparent ? 'translate-x-6' : 'translate-x-0'}`}></div>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 group-hover:text-black transition-colors">
                    Latar Belakang Transparan
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-6">
                  {/* Mode: Flat */}
                  <Button 
                    variant={result?.mode === ConversionMode.FLAT ? 'primary' : 'outline'}
                    className={`min-w-[140px] !rounded-full !py-4 font-black text-[10px] uppercase tracking-[0.2em] transition-all border-gray-600 ${result?.mode === ConversionMode.FLAT ? 'bg-black text-white' : 'hover:bg-black hover:text-white bg-white'}`}
                    onClick={() => handleConvert(ConversionMode.FLAT)}
                    disabled={status.isProcessing}
                  >
                    Flat
                  </Button>

                  {/* Mode: Dramatic */}
                  <Button 
                    variant={result?.mode === ConversionMode.DRAMATIC ? 'primary' : 'outline'}
                    className={`min-w-[140px] !rounded-full !py-4 font-black text-[10px] uppercase tracking-[0.2em] transition-all border-gray-600 ${result?.mode === ConversionMode.DRAMATIC ? 'bg-black text-white' : 'hover:bg-black hover:text-white bg-white'}`}
                    onClick={() => handleConvert(ConversionMode.DRAMATIC)}
                    disabled={status.isProcessing}
                  >
                    Dramatic
                  </Button>
                </div>

                {status.error && (
                  <div className="w-full max-w-md p-5 bg-red-50 text-red-600 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-center border border-red-100">
                    {status.error}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <footer className="mt-16 text-center">
          <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.5em]">STUDIO KARTUN v1.0</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
