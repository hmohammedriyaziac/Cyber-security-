import React, { useEffect, useState } from 'react';
import { PasswordMetrics } from '../types';
import { getSecurityAdvice } from '../services/geminiService';
import { Bot, RefreshCw } from 'lucide-react';

interface GeminiAdvisorProps {
  metrics: PasswordMetrics;
  entropy: number;
}

const GeminiAdvisor: React.FC<GeminiAdvisorProps> = ({ metrics, entropy }) => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Debounce the API call to avoid spamming while typing
  useEffect(() => {
    if (metrics.length === 0) {
      setAdvice(null);
      return;
    }

    const timer = setTimeout(async () => {
      if (metrics.length > 0) {
        setLoading(true);
        const result = await getSecurityAdvice(metrics, entropy);
        setAdvice(result);
        setLoading(false);
      }
    }, 1500); // 1.5s delay after typing stops

    return () => clearTimeout(timer);
  }, [metrics.length, metrics.hasLower, metrics.hasUpper, metrics.hasNumber, metrics.hasSymbol, entropy]);

  if (metrics.length === 0) return null;

  return (
    <div className="mt-8 relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
      <div className="relative bg-gray-900 border border-purple-500/30 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4 text-purple-400">
          <Bot className="w-6 h-6" />
          <h3 className="font-bold tracking-wider">AI SECURITY ANALYST</h3>
          {loading && <RefreshCw className="w-4 h-4 animate-spin ml-auto" />}
        </div>
        
        <div className="font-mono text-sm leading-relaxed text-gray-300 min-h-[80px]">
          {loading ? (
             <div className="flex flex-col gap-2 animate-pulse">
               <div className="h-2 bg-gray-700 rounded w-3/4"></div>
               <div className="h-2 bg-gray-700 rounded w-full"></div>
               <div className="h-2 bg-gray-700 rounded w-5/6"></div>
             </div>
          ) : (
            advice || "Analyzing password structure..."
          )}
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-800 text-xs text-gray-500 flex justify-between">
           <span>Powered by Google Gemini</span>
           <span className="text-yellow-500/80">⚠ Actual password is NOT sent to AI. Only metrics.</span>
        </div>
      </div>
    </div>
  );
};

export default GeminiAdvisor;