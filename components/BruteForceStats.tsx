import React from 'react';
import { CrackTimeEstimates } from '../types';
import { ShieldAlert, Cpu, Database } from 'lucide-react';

interface BruteForceStatsProps {
  estimates: CrackTimeEstimates;
}

const BruteForceStats: React.FC<BruteForceStatsProps> = ({ estimates }) => {
  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-xl">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-blue-400">
        <Cpu className="animate-pulse" />
        Brute-Force Simulator
      </h3>
      
      <div className="space-y-4">
        
        {/* Entropy Display */}
        <div className="flex justify-between items-center p-3 bg-gray-900 rounded-lg border border-blue-900/30">
            <span className="text-gray-400 text-sm">Info Entropy</span>
            <span className="text-blue-300 font-mono font-bold">{estimates.entropy} bits</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Card 1: Fast Attack */}
          <div className="bg-gray-900/80 p-4 rounded-lg border border-red-900/30 relative overflow-hidden group">
            <div className="absolute inset-0 bg-red-500/5 group-hover:bg-red-500/10 transition-colors"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2 text-red-400">
                <Database size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Supercomputer (MD5)</span>
              </div>
              <div className="text-2xl font-bold text-white font-mono break-words leading-tight">
                {estimates.offlineFastHash}
              </div>
              <p className="text-xs text-gray-500 mt-2">100 Billion guesses/sec</p>
            </div>
          </div>

           {/* Card 2: Modern GPU */}
           <div className="bg-gray-900/80 p-4 rounded-lg border border-orange-900/30 relative overflow-hidden group">
            <div className="absolute inset-0 bg-orange-500/5 group-hover:bg-orange-500/10 transition-colors"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2 text-orange-400">
                <Cpu size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Hacker GPU (SHA256)</span>
              </div>
              <div className="text-2xl font-bold text-white font-mono break-words leading-tight">
                {estimates.onlineNoRateLimit}
              </div>
               <p className="text-xs text-gray-500 mt-2">1 Million guesses/sec</p>
            </div>
          </div>

          {/* Card 3: Slow Hash */}
          <div className="bg-gray-900/80 p-4 rounded-lg border border-green-900/30 relative overflow-hidden group">
             <div className="absolute inset-0 bg-green-500/5 group-hover:bg-green-500/10 transition-colors"></div>
             <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2 text-green-400">
                <ShieldAlert size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Secure Hash (Bcrypt)</span>
              </div>
              <div className="text-2xl font-bold text-white font-mono break-words leading-tight">
                {estimates.offlineSlowHash}
              </div>
               <p className="text-xs text-gray-500 mt-2">10k guesses/sec</p>
            </div>
          </div>

        </div>
        
        <p className="text-xs text-gray-500 text-center mt-4">
          *Estimates assume a dedicated attacker with knowledge of the hashing algorithm but not the salt.
        </p>
      </div>
    </div>
  );
};

export default BruteForceStats;