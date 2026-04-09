import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Bot, Cpu, Zap } from 'lucide-react';

const AIModelCard = ({ model, response, score, isWinner, isLoading, side }) => {
  const isLeft = side === 'left';
  const accentColor = isLeft ? 'antique-brass' : 'antique-brass'; // Standardizing on premium brass
  const headerGradient = isLeft 
    ? 'from-antique-brass/20 to-antique-brass/5' 
    : 'from-antique-brass/30 to-antique-brass/10';

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: side === 'left' ? 0.2 : 0.4 }}
      className={`
        relative flex flex-col h-full rounded-2xl bg-dark-jungle/30 backdrop-blur-sm transition-all duration-500 overflow-hidden
        ${isWinner ? 'border-2 border-antique-brass shadow-[0_0_30px_rgba(207,157,123,0.15)]' : 'border border-white/5 hover:border-antique-brass/20'}
        hover:scale-[1.01] cursor-default group
      `}
    >
      {/* Glossy Header Area */}
      <div className={`h-24 shrink-0 bg-gradient-to-br ${headerGradient} relative overflow-hidden flex items-center px-6 gap-4 border-b border-white/5`}>
        {/* Abstract background patterns */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-antique-brass/5 rounded-full blur-2xl -mr-10 -mt-10" />
        
        {/* Avatar */}
        <div className={`
          relative w-14 h-14 shrink-0 rounded-xl bg-jet/40 border border-white/5 flex items-center justify-center p-3 
          ${isWinner ? 'glow-brass' : ''} group-hover:scale-110 transition-transform duration-500
        `}>
           {isLeft ? (
             <Bot className="w-full h-full text-antique-brass" />
           ) : (
             <Cpu className="w-full h-full text-antique-brass" />
           )}
           {isWinner && (
             <div className="absolute -top-3 -right-3 w-8 h-8 bg-antique-brass rounded-full flex items-center justify-center shadow-lg animate-bounce">
               <Trophy className="w-4 h-4 text-chinese-black" />
             </div>
           )}
        </div>

        <div className="flex flex-col">
          <h2 className="text-sm font-black text-antique-brass uppercase tracking-[0.2em]">{model}</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className={`w-1.5 h-1.5 rounded-full bg-coffee animate-pulse`} />
            <span className="text-[9px] font-bold text-antique-brass/40 uppercase tracking-widest">Active Link</span>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 flex flex-col p-6 min-h-0 bg-chinese-black/10">
        <div className={`flex-1 rounded-2xl border ${isWinner ? 'border-antique-brass/40 shadow-[inset_0_0_20px_rgba(207,157,123,0.1)]' : 'border-white/5'} p-6 overflow-y-auto custom-scrollbar relative bg-dark-jungle/40 backdrop-blur-xl font-space text-[14px] leading-relaxed tracking-wide`}>
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <motion.div 
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360],
                  borderColor: ['rgba(207,157,123,0.2)', 'rgba(207,157,123,1)', 'rgba(207,157,123,0.2)']
                }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-12 h-12 rounded-full border-t-2 border-antique-brass" 
              />
              <p className="text-antique-brass/60 font-black text-[10px] uppercase tracking-[0.4em] animate-pulse">Analyzing Neural Patterns...</p>
            </div>
          ) : response ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/5">
                <div className={`w-2 h-2 rounded-full ${isWinner ? 'bg-antique-brass' : 'bg-white/10'}`} />
                <span className="text-[10px] font-black uppercase tracking-widest text-antique-brass/40">Generated Solution</span>
              </div>
              <p className="text-antique-brass font-black whitespace-pre-wrap selection:bg-antique-brass selection:text-chinese-black text-base">
                {response}
              </p>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-antique-brass/10">
              <Zap className="w-12 h-12 mb-4 opacity-20" />
              <p className="text-[10px] font-black uppercase tracking-[0.3em]">Neural Link Offline</p>
            </div>
          )}
        </div>

        {/* Score Footer */}
        <AnimatePresence>
          {score && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between"
            >
              <div className="flex-1 mr-6">
                <div className="flex justify-between mb-2">
                   <div className="flex items-center gap-2">
                     <TrendingUp className="w-3 h-3 text-antique-brass/40" />
                     <span className="text-[9px] font-black text-antique-brass/30 uppercase tracking-[0.2em]">Output Accuracy</span>
                   </div>
                   <span className="text-[10px] font-black text-antique-brass/60 font-space italic">{score}%</span>
                </div>
                <div className="h-1.5 bg-jet/50 rounded-full overflow-hidden border border-white/5 p-[1px]">
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: `${score}%` }}
                     className={`h-full bg-gradient-to-r from-antique-brass to-coffee rounded-full shadow-[0_0_10px_rgba(207,157,123,0.3)]`}
                   />
                </div>
              </div>
              <div className="flex flex-col items-end">
                <div className="p-2 px-3 rounded-lg bg-antique-brass/10 border border-antique-brass/20">
                  <span className="text-2xl font-black text-antique-brass italic font-space leading-none tracking-tighter">{score}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default AIModelCard;
