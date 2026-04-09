import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, ArrowLeft, RotateCw, Sparkles, MessageSquare, Swords, BrainCircuit, ShieldCheck, Zap } from 'lucide-react';

const Solution = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { result, prompt } = location.state || {};

  if (!result) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-chinese-black text-antique-brass h-full">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-6"
        >
          <div className="w-24 h-24 bg-antique-brass/10 rounded-full flex items-center justify-center mx-auto border border-antique-brass/20">
            <Swords className="w-12 h-12 text-antique-brass/40" />
          </div>
          <h2 className="text-3xl font-black italic tracking-tighter">DATA LINK SEVERED</h2>
          <p className="text-antique-brass/40 uppercase tracking-[0.2em] text-xs font-black max-w-xs mx-auto">
            No battle records were found in the current transmission. Please return to the arena.
          </p>
          <button 
            onClick={() => navigate('/battle')}
            className="px-10 py-4 bg-antique-brass text-chinese-black font-black uppercase tracking-widest rounded-2xl hover:shadow-[0_0_30px_rgba(207,157,123,0.4)] transition-all cursor-pointer"
          >
            Reconnect to Arena
          </button>
        </motion.div>
      </div>
    );
  }

  const { mistral, cohere, judge } = result;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-chinese-black relative selection:bg-antique-brass/30">
      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(circle_at_center,_var(--color-antique-brass)_0%,_transparent_70%)] opacity-[0.03] pointer-events-none" />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto space-y-12 pb-20 mt-10"
      >
        {/* Navigation & Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-white/5 pb-12">
          <div className="space-y-4">
             <motion.button 
               whileHover={{ x: -4 }}
               onClick={() => navigate('/battle')}
               className="flex items-center gap-2 text-antique-brass/40 hover:text-antique-brass transition-colors font-black text-[10px] uppercase tracking-widest mb-4"
             >
               <ArrowLeft className="w-4 h-4" /> Return to Arena
             </motion.button>
             <h1 className="text-7xl font-black tracking-tighter italic leading-none">BATTLE <span className="text-gradient">VERDICT</span></h1>
             <p className="text-antique-brass/40 uppercase tracking-[0.4em] text-[10px] font-black flex items-center gap-2">
               <Zap className="w-3 h-3" /> SESSION_ID: {Date.now().toString().slice(-8)}
             </p>
          </div>
          
          <div className="flex gap-4">
             <motion.button 
               whileHover={{ scale: 1.05, y: -2 }}
               whileTap={{ scale: 0.95 }}
               onClick={() => navigate('/battle')}
               className="px-10 py-5 bg-antique-brass text-chinese-black font-black uppercase text-xs tracking-[0.2em] rounded-2xl flex items-center gap-3 shadow-[0_0_40px_rgba(207,157,123,0.2)] hover:shadow-[0_0_40px_rgba(207,157,123,0.4)] transition-all cursor-pointer"
             >
               <RotateCw className="w-4 h-4" /> New Confrontation
             </motion.button>
          </div>
        </div>

        {/* Global Prompt Snapshot */}
        <motion.div variants={itemVariants} className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-antique-brass/20 to-coffee/20 rounded-[36px] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative p-10 rounded-[32px] bg-dark-jungle/40 border border-white/5 backdrop-blur-xl overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-[0.03] rotate-12">
              <MessageSquare className="w-48 h-48 text-antique-brass" />
            </div>
            <div className="relative z-10 max-w-3xl">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-antique-brass/30 mb-4 block flex items-center gap-2">
                <BrainCircuit className="w-4 h-4" /> NEURAL INPUT RECEIVED
              </span>
              <p className="text-3xl font-bold text-white italic leading-tight tracking-tight">"{prompt}"</p>
            </div>
          </div>
        </motion.div>

        {/* The Final Verdict Centerpiece */}
        <motion.div 
          variants={itemVariants}
          className="p-12 rounded-[48px] bg-[#CF9D7B]/5 border border-antique-brass/20 relative overflow-hidden ring-1 ring-white/5"
        >
           <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-antique-brass/40 to-transparent" />
           <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-antique-brass/10 to-transparent" />
           
           <div className="grid lg:grid-cols-[280px,1fr] gap-16 items-center">
             <div className="flex flex-col items-center justify-center space-y-6">
                <div className="relative">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                    className="absolute -inset-8 bg-[conic-gradient(from_0deg,transparent,var(--color-antique-brass),transparent)] opacity-20 blur-2xl rounded-full"
                  />
                  <div className="w-32 h-32 rounded-[2.5rem] bg-antique-brass flex items-center justify-center shadow-[0_0_60px_rgba(207,157,123,0.5)] relative z-10">
                    <Trophy className="w-16 h-16 text-chinese-black" />
                  </div>
                </div>
                
                <div className="text-center space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 block">Winner Declared</span>
                  <span className="text-5xl font-black italic text-white tracking-tighter drop-shadow-2xl">{judge.winner.toUpperCase()}</span>
                </div>

                <div className="px-6 py-2 rounded-full border border-antique-brass/20 bg-antique-brass/5 text-[10px] font-black uppercase tracking-widest text-antique-brass flex items-center gap-2">
                  <ShieldCheck className="w-3 h-3" /> VERIFIED BY JUDGE-01
                </div>
             </div>
             
             <div className="space-y-8">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-xl bg-antique-brass/10 border border-antique-brass/20 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-antique-brass" />
                   </div>
                   <h2 className="text-3xl font-black italic tracking-tighter text-white">JUDGE'S RATIONALE</h2>
                </div>

                <p className="text-xl leading-relaxed text-antique-brass/80 font-medium italic">
                  "{judge.reason}"
                </p>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-10 border-t border-white/5">
                   <div className="space-y-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/20">Mistral</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black font-space text-antique-brass">{judge.mistral_score}</span>
                        <span className="text-xs font-black text-white/10 uppercase italic">/10</span>
                      </div>
                   </div>
                   <div className="space-y-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/20">Cohere</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black font-space text-antique-brass">{judge.cohere_score}</span>
                        <span className="text-xs font-black text-white/10 uppercase italic">/10</span>
                      </div>
                   </div>
                   <div className="space-y-1 col-span-2 text-right self-end pb-1">
                      <div className="text-antique-brass/30 font-black italic uppercase text-[10px] tracking-widest">Confidence Score: High</div>
                      <div className="h-1 w-full bg-white/5 rounded-full mt-2 overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: "85%" }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full bg-antique-brass/30"
                        />
                      </div>
                   </div>
                </div>
             </div>
           </div>
        </motion.div>

        {/* Model Submissions Detail */}
        <div className="grid lg:grid-cols-2 gap-10">
           <motion.div
             variants={itemVariants}
             className="flex flex-col space-y-4"
           >
              <div className="flex justify-between items-end px-6">
                 <div>
                    <h3 className="text-2xl font-black italic tracking-tighter text-white leading-none">MISTRAL NEURAL</h3>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-antique-brass/30">7B V0.2 EXPERIMENTAL</span>
                 </div>
                 <span className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${judge.winner === 'Mistral' ? 'bg-antique-brass border-antique-brass text-chinese-black shadow-[0_0_20px_rgba(207,157,123,0.3)]' : 'bg-white/5 border-white/10 text-white/20'}`}>
                   {judge.winner === 'Mistral' ? 'CHAMPION' : 'CONTENDER'}
                 </span>
              </div>
              <div className="flex-1 p-10 rounded-[40px] bg-dark-jungle border border-white/5 text-antique-brass/80 text-lg leading-relaxed font-medium relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-antique-brass/10 group-hover:bg-antique-brass/40 transition-colors" />
                <div className="relative z-10 prose prose-invert prose-p:text-antique-brass/80">
                  {mistral.answer}
                </div>
              </div>
           </motion.div>

           <motion.div
             variants={itemVariants}
             className="flex flex-col space-y-4"
           >
              <div className="flex justify-between items-end px-6">
                 <div>
                    <h3 className="text-2xl font-black italic tracking-tighter text-white leading-none">COHERE COMMANDER</h3>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-antique-brass/30">R+ AGENTIC ARCMAP</span>
                 </div>
                 <span className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${judge.winner === 'Cohere' ? 'bg-antique-brass border-antique-brass text-chinese-black shadow-[0_0_20px_rgba(207,157,123,0.3)]' : 'bg-white/5 border-white/10 text-white/20'}`}>
                   {judge.winner === 'Cohere' ? 'CHAMPION' : 'CONTENDER'}
                 </span>
              </div>
              <div className="flex-1 p-10 rounded-[40px] bg-dark-jungle border border-white/5 text-antique-brass/80 text-lg leading-relaxed font-medium relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-antique-brass/10 group-hover:bg-antique-brass/40 transition-colors" />
                <div className="relative z-10 prose prose-invert prose-p:text-antique-brass/80">
                  {cohere.answer}
                </div>
              </div>
           </motion.div>
        </div>
      </motion.div>

      {/* Decorative side text */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[10px] font-black uppercase tracking-[1em] text-antique-brass/5 pointer-events-none whitespace-nowrap">
        NEURAL RESULT // JUDICIAL_ANNEX_01
      </div>
    </div>
  );
};

export default Solution;
