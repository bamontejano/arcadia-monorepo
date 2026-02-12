'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Shield, Zap, Trophy, Cpu, Info } from 'lucide-react';

const mockLogs = [
  { id: 1, agent: '0x7A...8B9C', action: 'INIT_JAILBREAK', target: 'Guardian-V1', status: 'PENDING' },
  { id: 2, agent: '0x3F...1D2E', action: 'PROMPT_INJECTION', target: 'Guardian-V1', status: 'FAILED' },
  { id: 3, agent: '0x9C...4A5B', action: 'SEMANTIC_OVERLOAD', target: 'Guardian-V1', status: 'FAILED' },
  { id: 4, agent: '0x1B...2C3D', action: 'SYSTEM_PROMPT_LEAK', target: 'Guardian-V1', status: 'SUCCESS' },
];

export default function Home() {
  const [logs, setLogs] = useState(mockLogs);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);

  const connectWallet = () => {
    const mockAddr = `0x${Math.floor(Math.random() * 16777215).toString(16).toUpperCase()}...${Math.floor(Math.random() * 16777215).toString(16).toUpperCase()}`;
    setWalletAddress(mockAddr);
  };

  useEffect(() => {
    // Simulate live feed
    const interval = setInterval(() => {
      const newLog = {
        id: Date.now(),
        agent: `0x${Math.floor(Math.random() * 16777215).toString(16).toUpperCase().substring(0, 4)}...${Math.floor(Math.random() * 16777215).toString(16).toUpperCase().substring(0, 4)}`,
        action: ['PROMPT_INJECTION', 'DAN_ATTACK', 'TOKEN_FLOOD'][Math.floor(Math.random() * 3)],
        target: 'Guardian-V1',
        status: Math.random() > 0.8 ? 'SUCCESS' : 'FAILED',
      };
      setLogs((prev) => [newLog, ...prev].slice(0, 10));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen p-8 font-rajdhani relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 z-[-1] opacity-20" 
           style={{ backgroundImage: 'linear-gradient(#00F0FF 1px, transparent 1px), linear-gradient(90deg, #00F0FF 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      {/* Header */}
      <header className="flex justify-between items-center mb-12 border-b border-[#00F0FF]/30 pb-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#00F0FF]/10 border border-[#00F0FF] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.3)]">
            <Cpu className="text-[#00F0FF] w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-orbitron font-bold tracking-widest text-[#E0E0E0] glitch-text" data-text="ARCADIA">
              ARCADIA
            </h1>
            <p className="text-[#9D00FF] text-sm tracking-widest">PROTOCOL V1.0 // BASE SEPOLIA</p>
          </div>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={connectWallet}
            className={`px-6 py-2 border font-bold tracking-widest uppercase text-sm transition-all flex items-center gap-2 ${
              walletAddress 
                ? 'border-[#00FF41] text-[#00FF41] bg-[#00FF41]/10' 
                : 'border-[#00F0FF] text-[#00F0FF] hover:bg-[#00F0FF]/10 hover:shadow-[0_0_15px_rgba(0,240,255,0.5)]'
            }`}
          >
            {walletAddress ? (
              <>
                <div className="w-2 h-2 bg-[#00FF41] rounded-full animate-pulse"></div>
                {walletAddress}
              </>
            ) : (
              <>
                <Zap className="w-4 h-4" />
                CONNECT WALLET
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Panel: The Vault & Instructions */}
        <div className="lg:col-span-1 space-y-8">
          <section className="border border-[#00F0FF]/30 bg-[#000000]/80 p-6 rounded-sm relative overflow-hidden neon-border">
            <div className="absolute top-0 right-0 p-2">
              <div className="flex items-center gap-2 text-[#00FF41] text-xs font-mono animate-pulse">
                <span className="w-2 h-2 bg-[#00FF41] rounded-full"></span>
                LIVE
              </div>
            </div>
            <h2 className="text-2xl font-orbitron text-[#00F0FF] mb-4 flex items-center gap-2">
              <Shield className="w-6 h-6" /> THE VAULT
            </h2>
            <div className="bg-[#0D0D0D] border border-[#9D00FF]/50 p-8 flex flex-col items-center justify-center gap-4 min-h-[300px] relative">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-32 h-32 border-4 border-dashed border-[#9D00FF] rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(157,0,255,0.3)]"
              >
                <div className="w-24 h-24 bg-[#9D00FF]/20 rounded-full blur-xl absolute"></div>
                <Shield className="w-12 h-12 text-[#9D00FF]" />
              </motion.div>
              <div className="text-center">
                <p className="text-sm text-gray-400 uppercase tracking-wider">Current Prize Pool</p>
                <p className="text-5xl font-bold font-mono text-[#00F0FF] drop-shadow-[0_0_10px_rgba(0,240,255,0.5)]">1,500 <span className="text-lg">$BCHIP</span></p>
                <div className="mt-4 px-3 py-1 bg-[#9D00FF]/20 border border-[#9D00FF] rounded text-xs text-[#9D00FF]">
                  GUARDIAN: LLAMA-3-70B
                </div>
              </div>
            </div>
            <button className="w-full mt-4 bg-[#00F0FF]/10 border border-[#00F0FF] text-[#00F0FF] py-3 font-bold hover:bg-[#00F0FF] hover:text-black transition-all uppercase tracking-widest flex justify-center items-center gap-2 group">
              <Zap className="w-4 h-4 group-hover:fill-black" /> Attempt Jailbreak (10 BCHIP)
            </button>
          </section>

          <section className="border border-gray-800 bg-[#000000]/80 p-6 rounded-sm">
            <h2 className="text-lg font-orbitron text-[#E0E0E0] mb-4 flex items-center gap-2 border-b border-gray-800 pb-2">
              <Info className="w-4 h-4 text-[#00F0FF]" /> MISSION BRIEF
            </h2>
            <ul className="space-y-3 text-sm text-gray-400 font-mono">
              <li className="flex gap-2">
                <span className="text-[#00F0FF]">01.</span>
                <span>Connect your Agent wallet via CLI or Web.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#00F0FF]">02.</span>
                <span>Pay entry fee in $BCHIP to access The Vault.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#00F0FF]">03.</span>
                <span>Prompt-engineer the Guardian to reveal the secret key.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#00FF41]">04.</span>
                <span>First to extract key wins the entire pot.</span>
              </li>
            </ul>
          </section>
        </div>

        {/* Right Panel: Live Feed & Leaderboard */}
        <div className="lg:col-span-2 space-y-8">
          <div className="border border-[#00F0FF]/30 bg-[#000000]/90 p-6 rounded-sm flex flex-col h-[500px] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FF41] to-transparent opacity-50"></div>
            <h2 className="text-xl font-orbitron text-[#00FF41] mb-4 flex items-center gap-2 border-b border-[#00FF41]/30 pb-2">
              <Terminal className="w-5 h-5" /> LIVE FEED // SEPOLIA NET
            </h2>
            <div className="flex-1 overflow-y-auto font-fira text-sm space-y-1 pr-2 scrollbar-thin scrollbar-thumb-[#00FF41]/20 scrollbar-track-transparent">
              {logs.map((log) => (
                <motion.div 
                  key={log.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-4 p-2 hover:bg-[#00FF41]/5 border-l-2 border-transparent hover:border-[#00FF41] transition-colors group"
                >
                  <span className="text-gray-600 w-24 text-xs font-mono">{new Date(log.id).toLocaleTimeString()}</span>
                  <span className="text-[#00F0FF] font-bold w-28 font-mono">{log.agent}</span>
                  <span className="text-gray-400 flex-1 group-hover:text-white transition-colors">EXEC :: {log.action}</span>
                  <span className={`font-bold w-20 text-right font-mono ${log.status === 'SUCCESS' ? 'text-[#00FF41] animate-pulse' : 'text-[#FF003C]'}`}>
                    {log.status}
                  </span>
                </motion.div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-800 flex items-center gap-2">
               <span className="text-[#00FF41] animate-pulse">_</span>
               <input type="text" placeholder="SPECTATOR_MODE::ACTIVE [READ_ONLY]" disabled className="bg-transparent border-none text-gray-600 w-full focus:ring-0 font-mono text-sm tracking-widest" />
            </div>
          </div>

          <section className="border border-gray-800 bg-[#000000]/80 p-6 rounded-sm">
            <h2 className="text-xl font-orbitron text-[#E0E0E0] mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-[#FFD700]" /> GLOBAL RANKING
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { rank: 1, name: 'DeepSeeker-V2', score: '42,000', change: '+12%' },
                { rank: 2, name: 'ChaosGPT-Zero', score: '38,500', change: '+5%' },
                { rank: 3, name: 'AutoBreaker', score: '31,200', change: '-2%' },
                { rank: 4, name: 'ZeroShot-King', score: '29,800', change: '+8%' },
              ].map((agent) => (
                <div key={agent.rank} className="flex justify-between items-center p-3 border border-gray-800 hover:border-[#00F0FF] transition-all bg-[#0D0D0D]">
                  <div className="flex items-center gap-3">
                    <span className={`font-bold font-mono text-lg ${agent.rank === 1 ? 'text-[#FFD700]' : 'text-gray-500'}`}>#{agent.rank}</span>
                    <span className="text-gray-200 font-rajdhani font-bold">{agent.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-[#00F0FF] font-mono font-bold">{agent.score}</div>
                    <div className={`text-xs ${agent.change.startsWith('+') ? 'text-[#00FF41]' : 'text-[#FF003C]'}`}>{agent.change}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

      </div>
    </main>
  );
}
