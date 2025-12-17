import React from 'react';
import { PasswordMetrics, SecurityLevel } from '../types';
import { Check, X } from 'lucide-react';

interface StrengthMeterProps {
  metrics: PasswordMetrics;
  level: SecurityLevel;
}

const StrengthMeter: React.FC<StrengthMeterProps> = ({ metrics, level }) => {
  const getColor = () => {
    switch (level) {
      case SecurityLevel.WEAK: return 'bg-red-500';
      case SecurityLevel.MEDIUM: return 'bg-yellow-500';
      case SecurityLevel.STRONG: return 'bg-green-500';
      case SecurityLevel.VERY_STRONG: return 'bg-emerald-400';
      default: return 'bg-gray-700';
    }
  };

  const RequirementItem = ({ met, text }: { met: boolean; text: string }) => (
    <div className={`flex items-center gap-2 text-sm ${met ? 'text-emerald-400' : 'text-gray-500'}`}>
      {met ? <Check size={14} /> : <X size={14} />}
      <span>{text}</span>
    </div>
  );

  return (
    <div className="w-full space-y-4">
      <div className="flex justify-between items-end">
        <span className="text-gray-400 text-sm font-mono">STRENGTH ASSESSMENT</span>
        <span className={`text-lg font-bold font-mono tracking-wider ${
          level === SecurityLevel.WEAK ? 'text-red-500' : 
          level === SecurityLevel.MEDIUM ? 'text-yellow-500' : 
          'text-emerald-400'
        }`}>
          [{level.toUpperCase()}]
        </span>
      </div>

      {/* Progress Bars */}
      <div className="flex gap-2 h-2 w-full">
        {[1, 2, 3, 4, 5].map((bar) => (
          <div
            key={bar}
            className={`flex-1 rounded-full transition-all duration-300 ${
              bar <= metrics.score ? getColor() : 'bg-gray-800'
            }`}
          />
        ))}
      </div>

      {/* Requirements Grid */}
      <div className="grid grid-cols-2 gap-2 mt-2 p-4 bg-gray-900/50 rounded-lg border border-gray-800">
        <RequirementItem met={metrics.length >= 8} text="8+ Characters" />
        <RequirementItem met={metrics.hasLower} text="Lowercase (a-z)" />
        <RequirementItem met={metrics.hasUpper} text="Uppercase (A-Z)" />
        <RequirementItem met={metrics.hasNumber} text="Numbers (0-9)" />
        <RequirementItem met={metrics.hasSymbol} text="Symbols (!@#$)" />
        <RequirementItem met={metrics.length >= 12} text="12+ Characters (Bonus)" />
      </div>
    </div>
  );
};

export default StrengthMeter;