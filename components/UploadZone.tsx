
import React, { useState, useRef, useCallback } from 'react';
import { MAX_FILE_SIZE_BYTES, MAX_FILE_SIZE_MB } from '../constants.tsx';

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

export const UploadZone: React.FC<UploadZoneProps> = ({ onFileSelect, disabled }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Daftar MIME type yang didukung oleh Gemini API
  const supportedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];

  const handleFile = useCallback((file: File) => {
    // Validasi Ukuran
    if (file.size > MAX_FILE_SIZE_BYTES) {
      alert(`File terlalu besar! Ukuran maksimal adalah ${MAX_FILE_SIZE_MB}MB.`);
      return;
    }

    // Validasi Tipe File (Mencegah TIFF dan format lain yang tidak didukung)
    if (!supportedTypes.includes(file.type)) {
      alert('Format file tidak didukung. Silakan gunakan PNG, JPG, atau WebP. (TIFF tidak didukung oleh sistem)');
      return;
    }

    onFileSelect(file);
  }, [onFileSelect]);

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      className={`relative w-full border-2 border-dashed rounded-[32px] p-16 transition-all duration-300 flex flex-col items-center justify-center cursor-pointer
        ${isDragging ? 'border-black bg-gray-50' : 'border-gray-200 bg-white hover:border-black'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      onClick={() => !disabled && fileInputRef.current?.click()}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        accept=".png,.jpg,.jpeg,.webp"
        className="hidden"
        disabled={disabled}
      />
      
      <h3 className="text-xl font-black text-gray-900 mb-4 uppercase tracking-tighter">UNGGAH FOTO</h3>
      <p className="text-gray-400 text-center text-xs font-bold uppercase tracking-widest max-w-xs leading-relaxed">
        Klik atau tarik file ke sini<br/>
        Maksimal {MAX_FILE_SIZE_MB}MB
      </p>
      
      <div className="mt-8 px-6 py-2 bg-gray-50 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
        PNG • JPG • JPEG • WEBP
      </div>
    </div>
  );
};
