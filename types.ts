export interface PasswordMetrics {
  length: number;
  hasLower: boolean;
  hasUpper: boolean;
  hasNumber: boolean;
  hasSymbol: boolean;
  score: number; // 0-5
}

export interface CrackTimeEstimates {
  onlineNoRateLimit: string;
  offlineFastHash: string;
  offlineSlowHash: string;
  entropy: number; // in bits
}

export enum SecurityLevel {
  WEAK = 'Weak',
  MEDIUM = 'Medium',
  STRONG = 'Strong',
  VERY_STRONG = 'Very Strong'
}
