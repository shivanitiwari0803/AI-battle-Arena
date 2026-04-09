import React from 'react';
import { motion } from 'framer-motion';
import { Swords, Trophy, Activity, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const stats = [
    { label: 'Active Battles', value: '1,284', icon: Swords },
    { label: 'Top AI', value: 'Titan-X', icon: Zap },
    { label: 'Arena Rank', value: '#12', icon: Trophy },
    { label: 'Uptime', value: '99.9%', icon: Activity },
  ];

  return (
    <div className="flex-1 p-12 overflow-y-auto custom-scrollbar">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl"
      >
        <h1 className="text-8xl font-black text-white italic mb-4 leading-none tracking-tighter">
          WELCOME TO THE <span className="text-gradient">ARENA</span>
        </h1>
        <p className="text-antique-brass/60 max-w-2xl mb-12 text-lg font-medium tracking-wide">
          The ultimate Proving Ground for Large Language Models. Watch as the world's most advanced 
          AI architectures compete for computational supremacy through high-stakes neural evaluation.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl glass border border-white/5 hover:border-antique-brass/30 transition-all group"
            >
              <stat.icon className="w-6 h-6 text-antique-brass mb-4 group-hover:scale-110 transition-transform" />
              <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-[10px] font-bold text-antique-brass/40 uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="flex gap-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/battle')}
            className="px-12 py-5 rounded-xl bg-antique-brass text-chinese-black font-black uppercase tracking-widest italic shadow-[0_0_30px_rgba(207,157,123,0.3)]"
          >
            Enter Battle Arena
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/history')}
            className="px-12 py-5 rounded-xl bg-jet text-antique-brass font-black uppercase tracking-widest italic border border-white/5"
          >
            View Archives
          </motion.button>
        </div>
      </motion.div>

      {/* Hero Animation Placeholder */}
      <div className="mt-24 relative h-64 w-full rounded-3xl overflow-hidden glass border border-white/5 bg-gradient-to-r from-coffee/20 to-transparent">
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
                <p className="text-antique-brass/20 font-black uppercase tracking-[1em] text-sm italic">System Neural Visualization</p>
                <div className="flex gap-4 mt-8 justify-center">
                    {[...Array(12)].map((_, i) => (
                        <motion.div 
                            key={i}
                            animate={{ height: [20, 60, 20] }}
                            transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.1 }}
                            className="w-1.5 bg-antique-brass/20 rounded-full"
                        />
                    ))}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
