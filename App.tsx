import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Lock, RefreshCcw, ShieldCheck } from 'lucide-react';
import StrengthMeter from './components/StrengthMeter';
import BruteForceStats from './components/BruteForceStats';
import GeminiAdvisor from './components/GeminiAdvisor';
import { analyzePassword, calculateScore, getSecurityLevel, calculateCrackTime, generateSHA256 } from './utils';
import { PasswordMetrics, SecurityLevel, CrackTimeEstimates } from './types';

function App() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [metrics, setMetrics] = useState<PasswordMetrics>({
    length: 0, hasLower: false, hasUpper: false, hasNumber: false, hasSymbol: false, score: 0
  });
  const [securityLevel, setSecurityLevel] = useState<SecurityLevel>(SecurityLevel.WEAK);
  const [estimates, setEstimates] = useState<CrackTimeEstimates>({
    onlineNoRateLimit: 'Instant', offlineFastHash: 'Instant', offlineSlowHash: 'Instant', entropy: 0
  });
  const [hash, setHash] = useState<string>('');

  useEffect(() => {
    const newMetrics = analyzePassword(password);
    const score = calculateScore(newMetrics);
    newMetrics.score = score;
    
    setMetrics(newMetrics);
    setSecurityLevel(getSecurityLevel(score));
    setEstimates(calculateCrackTime(password));

    if (password) {
      generateSHA256(password).then(setHash);
    } else {
      setHash('');
    }
  }, [password]);

  const generateRandomPassword = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    let newPass = "";
    for (let i = 0; i < 16; i++) {
      newPass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(newPass);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-gray-100 p-4 md:p-8 flex items-center justify-center">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Input and Basic Stats */}
        <div className="space-y-6">
          <div className="mb-8">
             <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center gap-3">
               <ShieldCheck className="text-cyan-400" size={32} />
               CyberGuard
             </h1>
             <p className="text-gray-400 mt-2">Advanced Password Entropy Analyzer</p>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-2xl relative overflow-hidden">
             {/* Glowing border effect */}
             <div className={`absolute top-0 left-0 w-1 h-full transition-colors duration-500 ${
               securityLevel === SecurityLevel.WEAK ? 'bg-red-500' :
               securityLevel === SecurityLevel.MEDIUM ? 'bg-yellow-500' :
               'bg-emerald-500'
             }`}></div>

            <label className="block text-sm font-medium text-gray-400 mb-2">TARGET PASSWORD</label>
            <div className="relative mb-4">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-500" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                className="block w-full pl-10 pr-12 py-4 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-lg tracking-wider font-mono placeholder-gray-600 transition-all"
                placeholder="Enter password to test..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

             <div className="flex justify-between items-center mb-6">
                 <button 
                  onClick={generateRandomPassword}
                  className="text-xs flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors font-mono"
                 >
                   <RefreshCcw size={12} />
                   GENERATE RANDOM
                 </button>
                 <span className="text-xs text-gray-500 font-mono">
                   {password.length} CHARS
                 </span>
             </div>

            <StrengthMeter metrics={metrics} level={securityLevel} />
          </div>

          {/* Hashing Demo */}
          <div className="bg-gray-800 p-4 rounded-xl border border-gray-700">
            <h3 className="text-xs font-bold text-gray-400 uppercase mb-2">SHA-256 Hash Preview</h3>
            <div className="bg-black/50 p-3 rounded font-mono text-xs text-gray-400 break-all border border-gray-700/50">
              {hash || "Waiting for input..."}
            </div>
            <p className="text-[10px] text-gray-500 mt-2">
              *Passwords should never be stored in plain text. This is how your password looks in a database.
            </p>
          </div>
        </div>

        {/* Right Column: Advanced Stats & AI */}
        <div className="space-y-6 flex flex-col justify-center">
          
          <BruteForceStats estimates={estimates} />
          
          <GeminiAdvisor metrics={metrics} entropy={estimates.entropy} />

          <div className="bg-blue-900/20 border border-blue-500/20 p-4 rounded-lg">
             <h4 className="text-blue-400 font-bold text-sm mb-2">Did you know?</h4>
             <p className="text-sm text-gray-400 leading-relaxed">
               Adding just one special character to a 10-character password can increase the time it takes to crack it from days to centuries, depending on the algorithm used.
             </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;