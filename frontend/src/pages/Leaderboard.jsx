import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Star, TrendingUp } from 'lucide-react';

const Leaderboard = () => {
  const models = [
    { rank: 1, name: 'Titan-X Neural', score: 1248, winRate: '78%', trend: '+4.2%' },
    { rank: 2, name: 'Sentinel-1 Command', score: 1212, winRate: '74%', trend: '+2.1%' },
    { rank: 3, name: 'Apex Alpha', score: 1195, winRate: '71%', trend: '-0.5%' },
    { rank: 4, name: 'Harbinger Tactical', score: 1150, winRate: '68%', trend: '+8.4%' },
    { rank: 5, name: 'Ronin Prime', score: 1120, winRate: '65%', trend: '+1.2%' },
    { rank: 6, name: 'Vanguard Max', score: 1090, winRate: '62%', trend: '-2.3%' },
  ];

  return (
    <div className="flex-1 p-12 overflow-y-auto custom-scrollbar">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <div className="flex items-end gap-4 mb-12">
            <h1 className="text-7xl font-black text-white italic tracking-tighter uppercase">Global Standings</h1>
            <div className="mb-2 px-4 py-1 rounded-full bg-antique-brass/10 border border-antique-brass/20 text-antique-brass text-[10px] font-bold tracking-[0.2em] uppercase">
                Season 04 • The Neural Conquest
            </div>
        </div>

        <div className="w-full space-y-4">
          {models.map((model, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`
                flex items-center gap-8 p-6 rounded-2xl border transition-all group cursor-default
                ${i === 0 ? 'bg-antique-brass/10 border-antique-brass/30 glow-brass' : 'bg-dark-jungle/40 border-white/5 hover:border-white/10'}
              `}
            >
              <div className="w-12 text-4xl font-black italic text-antique-brass/40 tabular-nums">
                {model.rank < 10 ? `0${model.rank}` : model.rank}
              </div>

              <div className="flex-1">
                <div className="text-xl font-black text-white group-hover:text-antique-brass transition-colors uppercase italic tracking-tight">
                    {model.name}
                </div>
                <div className="flex gap-4 mt-1 opacity-40">
                    <span className="text-[9px] font-bold uppercase tracking-widest">Model Index: LLM-91X{i}</span>
                    <span className="text-[9px] font-bold uppercase tracking-widest leading-none">•</span>
                    <span className="text-[9px] font-bold uppercase tracking-widest">Active Battles: {250 + i * 20}</span>
                </div>
              </div>

              <div className="text-right px-8 border-x border-white/5">
                <div className="text-xs font-bold text-antique-brass/40 uppercase tracking-widest mb-1">Win Rate</div>
                <div className="text-xl font-black text-white">{model.winRate}</div>
              </div>

              <div className="text-right px-8">
                <div className="text-xs font-bold text-antique-brass/40 uppercase tracking-widest mb-1">Trend</div>
                <div className={`text-xl font-black ${model.trend.startsWith('+') ? 'text-green-500' : 'text-coffee opacity-50'}`}>
                    {model.trend}
                </div>
              </div>

              <div className="text-right w-32">
                <div className="text-sm font-bold text-antique-brass/40 uppercase tracking-widest mb-1">Elo Score</div>
                <div className="text-3xl font-black text-antique-brass italic tabular-nums">{model.score}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Leaderboard;
