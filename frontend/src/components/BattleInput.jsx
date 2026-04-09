import React from 'react';
import { motion } from 'framer-motion';
import { Send, Crosshair } from 'lucide-react';

const BattleInput = ({ onStart, isLoading }) => {
  const [prompt, setPrompt] = React.useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onStart(prompt);
      setPrompt('');
    }
  };

  return (
    <div className="p-8 pb-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-4 px-6 text-antique-brass/40">
          <div className="w-8 h-px bg-antique-brass/20" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] italic">Tactical Query Input</span>
        </div>
        
        <form onSubmit={handleSubmit} className="relative group w-full">
          {/* Subtle glow effect background */}
          <div className="absolute -inset-1 bg-antique-brass/10 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition duration-500"></div>
          
          <div className="relative flex items-center bg-dark-jungle/60 backdrop-blur-3xl border border-white/5 rounded-2xl p-2 pl-6 focus-within:border-antique-brass/40 transition-all duration-500">
            <Crosshair className="w-5 h-5 text-antique-brass/40 mr-4 group-focus-within:text-antique-brass transition-colors" />
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="ASK A QUESTION TO BEGIN THE NEURAL BATTLE..."
              className="flex-1 bg-transparent border-none outline-none text-antique-brass text-sm placeholder:text-antique-brass/20 py-3 tracking-widest font-black"
              disabled={isLoading}
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isLoading || !prompt.trim()}
              type="submit"
              className={`
                flex items-center gap-3 px-10 py-4 rounded-xl font-black uppercase tracking-[0.2em] text-[10px] transition-all
                ${isLoading || !prompt.trim() 
                  ? 'bg-jet/50 text-antique-brass/10 cursor-not-allowed border border-white/5' 
                  : 'bg-antique-brass text-chinese-black shadow-[0_0_20px_rgba(207,157,123,0.2)] hover:shadow-[0_0_30px_rgba(207,157,123,0.4)]'}
              `}
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-chinese-black/30 border-t-chinese-black rounded-full animate-spin" />
              ) : (
                <>
                  Execute Battle
                  <Send className="w-3 h-3" />
                </>
              )}
            </motion.button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BattleInput;
