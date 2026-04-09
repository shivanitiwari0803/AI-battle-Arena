import React from 'react';
import { Search, Bell, User, LogOut, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="h-20 bg-chinese-black/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-8 relative z-10 shrink-0">
      <div className="flex items-center gap-8">
        <h1 className="text-xl font-black tracking-widest text-gradient uppercase italic">
          Neural Conflict
        </h1>
        
        
      </div>

      <div className="flex items-center gap-6">
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-xl bg-jet/30 border border-white/5 text-antique-brass/40 hover:text-antique-brass transition-all cursor-pointer"
        >
          {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>

        <div className="relative">
          <Bell className="w-5 h-5 text-antique-brass/40 cursor-pointer hover:text-antique-brass transition-colors" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-coffee rounded-full border-2 border-chinese-black" />
        </div>
        
        <div className="flex items-center gap-3 pl-6 border-l border-white/5 group relative">
          <div className="text-right">
            <p className="text-xs font-black text-antique-brass leading-none uppercase tracking-wider">
              {user?.username || 'Guest'}
            </p>
            <p className="text-[9px] text-coffee font-bold uppercase tracking-tighter mt-1">
              {user?.role || 'Spectator'}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-jet/50 p-[1px] group-hover:glow-brass transition-all duration-300">
            <div className="w-full h-full rounded-[11px] bg-chinese-black flex items-center justify-center border border-white/5">
              <User className="w-5 h-5 text-antique-brass/60" />
            </div>
          </div>

          <button 
            onClick={logout}
            className="absolute -bottom-10 right-0 px-4 py-2 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
          >
            Terminal Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
