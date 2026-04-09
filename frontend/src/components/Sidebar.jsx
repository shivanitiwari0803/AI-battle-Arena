import React from 'react';
import { Home as HomeIcon, Swords, Trophy, Settings, Ghost } from 'lucide-react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';

const sidebarItems = [
  { icon: HomeIcon, label: 'Home', path: '/' },
  { icon: Swords, label: 'Battle', path: '/battle' },
  { icon: Trophy, label: 'Leaderboard', path: '/leaderboard' },
  { icon: Ghost, label: 'History', path: '/history' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

const Sidebar = () => {
  return (
    <div className="w-64 h-full flex flex-col bg-chinese-black border-r border-white/5 relative z-20">
      <div className="p-8">
        <div className="flex items-center gap-3 text-3xl font-black italic tracking-tighter text-gradient">
          <Swords className="w-8 h-8 text-antique-brass" />
          ARENA.AI
        </div>
      </div>

      <nav className="flex-1 px-4 py-8 space-y-3">
        {sidebarItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              relative flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer transition-all duration-300
              ${isActive 
                ? 'bg-antique-brass/10 text-antique-brass border border-antique-brass/20 shadow-[0_0_15px_rgba(207,157,123,0.1)]' 
                : 'text-antique-brass/30 hover:text-antique-brass hover:bg-white/5'}
            `}
          >
            {({ isActive }) => (
              <>
                <item.icon className="w-5 h-5" />
                <span className="font-black uppercase text-xs tracking-[0.2em]">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="active-indicator"
                    className="absolute right-2 w-1 h-5 rounded-full bg-antique-brass shadow-[0_0_10px_rgba(207,157,123,0.8)]"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <div className="p-6 rounded-3xl bg-dark-jungle border border-white/5 bg-gradient-to-b from-transparent to-antique-brass/5">
          <div className="flex justify-between items-end mb-3">
             <div className="text-[10px] text-antique-brass/40 uppercase tracking-[0.3em] font-black">Link Stability</div>
             <div className="text-xs font-black text-antique-brass">98.2%</div>
          </div>
          <div className="w-full h-1 bg-jet rounded-full overflow-hidden">
            <motion.div 
               initial={{ width: 0 }}
               animate={{ width: '98%' }}
               className="h-full bg-antique-brass" 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
