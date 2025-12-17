import { PasswordMetrics, SecurityLevel, CrackTimeEstimates } from './types';

export const analyzePassword = (password: string): PasswordMetrics => {
  return {
    length: password.length,
    hasLower: /[a-z]/.test(password),
    hasUpper: /[A-Z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSymbol: /[^a-zA-Z0-9]/.test(password),
    score: 0 // Calculated later
  };
};

export const calculateScore = (metrics: PasswordMetrics): number => {
  let score = 0;
  if (metrics.length > 0) {
    if (metrics.length >= 8) score += 1;
    if (metrics.length >= 12) score += 1;
    if (metrics.hasLower && metrics.hasUpper) score += 1;
    if (metrics.hasNumber) score += 1;
    if (metrics.hasSymbol) score += 1;
  }
  return score;
};

export const getSecurityLevel = (score: number): SecurityLevel => {
  if (score <= 2) return SecurityLevel.WEAK;
  if (score === 3) return SecurityLevel.MEDIUM;
  if (score === 4) return SecurityLevel.STRONG;
  return SecurityLevel.VERY_STRONG;
};

export const calculateCrackTime = (password: string): CrackTimeEstimates => {
  let poolSize = 0;
  if (/[a-z]/.test(password)) poolSize += 26;
  if (/[A-Z]/.test(password)) poolSize += 26;
  if (/[0-9]/.test(password)) poolSize += 10;
  if (/[^a-zA-Z0-9]/.test(password)) poolSize += 32;

  if (poolSize === 0) return {
    onlineNoRateLimit: 'Instant',
    offlineFastHash: 'Instant',
    offlineSlowHash: 'Instant',
    entropy: 0
  };

  const combinations = Math.pow(poolSize, password.length);
  const entropy = Math.log2(combinations);

  // Assumptions
  const onlineRate = 1000; // 1k guesses/sec
  const offlineFastRate = 100_000_000_000; // 100 Billion/sec (High end GPU cluster)
  const offlineSlowRate = 10_000; // 10k/sec (bcrypt/argon2)

  const formatTime = (seconds: number): string => {
    if (seconds < 1) return 'Instant';
    if (seconds < 60) return `${Math.round(seconds)} seconds`;
    if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
    if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
    if (seconds < 31536000) return `${Math.round(seconds / 86400)} days`;
    if (seconds < 31536000 * 100) return `${Math.round(seconds / 31536000)} years`;
    return 'Centuries';
  };

  return {
    onlineNoRateLimit: formatTime(combinations / onlineRate),
    offlineFastHash: formatTime(combinations / offlineFastRate),
    offlineSlowHash: formatTime(combinations / offlineSlowRate),
    entropy: parseFloat(entropy.toFixed(2))
  };
};

export const generateSHA256 = async (message: string) => {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
};
