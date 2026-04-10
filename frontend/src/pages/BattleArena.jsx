import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Swords, Trophy, Sparkles, TrendingUp, Info } from 'lucide-react';
import AIModelCard from '../components/AIModelCard';
import BattleInput from '../components/BattleInput';
import API_URL from './api';

const BattleArena = () => {
  const navigate = useNavigate();
  const [battleState, setBattleState] = useState({
    active: false,
    loading: false,
    model1: { response: null, score: null },
    model2: { response: null, score: null },
    winner: null,
    winnerReason: null
  });

  const handleStartBattle = async (prompt) => {
    setBattleState({
      active: true,
      loading: true,
      model1: { response: null, score: null },
      model2: { response: null, score: null },
      winner: null,
      winnerReason: null
    });

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 60000); // 60 second timeout

      const response = await fetch(`${API_URL}/use-graph`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userMessage: prompt }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) throw new Error('Battle Link Failed');
      
      const data = await response.json();
      const { result } = data;

      if (!result || !result.judge) {
        throw new Error('Incomplete battle data received');
      }

      // Navigate to solution page with the results
      navigate('/solution', { 
        state: { 
          result, 
          prompt 
        } 
      });
      
    } catch (error) {
      console.error("Battle Error:", error);
      alert(error.name === 'AbortError' ? "Battle Timed Out (Neural link too slow)" : "Battle Failed to Initialize");
      setBattleState(prev => ({ ...prev, loading: false }));
    }

  };

  return (
    <main className="flex-1 flex flex-col min-h-0 relative overflow-hidden">
      {/* Battle Grid Area */}
      <div className={`flex-1 p-8 grid grid-cols-1 lg:grid-cols-[1fr,120px,1fr] gap-8 items-stretch min-h-0`}>
        <div className="flex flex-col min-h-0">
          <AIModelCard 
            model="Mistral 7B Neural"
            side="left"
            response={battleState.model1.response}
            score={battleState.model1.score}
            isWinner={battleState.winner === 'Mistral'}
            isLoading={battleState.loading}
          />
        </div>

        <div className="flex items-center justify-center relative">
          <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
            <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-antique-brass to-transparent" />
          </div>
          
          <div className="relative flex flex-col items-center gap-8 z-10">
            <div className="w-[1px] h-24 bg-antique-brass/20 rounded-full" />
            
            <motion.div 
              animate={battleState.loading ? { 
                scale: [1, 1.2, 1], 
                rotate: [0, 180, 360],
                boxShadow: ['0 0 0px 0px rgba(207,157,123,0)', '0 0 40px 10px rgba(207,157,123,0.3)', '0 0 0px 0px rgba(207,157,123,0)']
              } : {}}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className={`
                w-20 h-20 rounded-3xl bg-chinese-black border border-antique-brass/30 flex flex-col items-center justify-center gap-1 shadow-2xl
                ${battleState.loading ? 'border-antique-brass' : ''}
              `}
            >
              <Swords className={`w-8 h-8 ${battleState.loading ? 'text-antique-brass' : 'text-antique-brass/40'}`} />
              <span className="text-[10px] font-black italic tracking-widest text-antique-brass/60">VS</span>
            </motion.div>
            
            <div className="w-[1px] h-24 bg-antique-brass/20 rounded-full" />
          </div>
        </div>

        <div className="flex flex-col min-h-0">
          <AIModelCard 
            model="Cohere R+ Commander"
            side="right"
            response={battleState.model2.response}
            score={battleState.model2.score}
            isWinner={battleState.winner === 'Cohere'}
            isLoading={battleState.loading}
          />
        </div>
      </div>

      <div className={`transition-all duration-700`}>
        <BattleInput onStart={handleStartBattle} isLoading={battleState.loading} />
      </div>
    </main>
  );
};

export default BattleArena;
