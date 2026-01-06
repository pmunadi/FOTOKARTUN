
export enum ConversionMode {
  FLAT = 'FLAT',
  DRAMATIC = 'DRAMATIC'
}

export interface ProcessingState {
  isUploading: boolean;
  isProcessing: boolean;
  error: string | null;
  progressMessage: string;
}

export interface IllustrationResult {
  imageUrl: string;
  mode: ConversionMode;
  timestamp: string;
}
