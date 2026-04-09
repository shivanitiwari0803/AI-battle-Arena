import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swords, Lock, User, ArrowRight } from 'lucide-react';

const Login = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(credentials);
    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 z-[-2] bg-chinese-black" />
      <div className="absolute inset-0 z-[-1] bg-[radial-gradient(circle_at_center,_var(--color-antique-brass)_0%,_transparent_70%)] opacity-20" />
      
      {/* Animated Decorative Blobs */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-antique-brass/10 rounded-full blur-[120px] animate-blob" />
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-coffee/10 rounded-full blur-[120px] animate-blob animation-delay-2000" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md p-10 rounded-[40px] bg-dark-jungle/80 border border-white/10 shadow-2xl backdrop-blur-2xl relative overflow-hidden ring-1 ring-white/5"
      >
        {/* Top Highlight Bar */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-antique-brass/50 to-transparent" />
        
        <div className="flex justify-center mb-8">
          <motion.div 
            initial={{ scale: 0.8, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            className="w-20 h-20 rounded-3xl bg-antique-brass/10 border border-antique-brass/30 flex items-center justify-center shadow-inner"
          >
            <Swords className="w-10 h-10 text-antique-brass" />
          </motion.div>
        </div>

        <div className="text-center mb-10">
          <h1 className="text-4xl mb-2 italic tracking-tighter text-white">Neural Access</h1>
          <p className="text-antique-brass/60 uppercase tracking-[0.3em] text-[10px] font-black">
            Enter your credentials to enter the arena
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-antique-brass/70 ml-1">Username</label>
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-antique-brass/60 group-focus-within:text-antique-brass transition-colors" />
              <input
                type="text"
                required
                className="w-full bg-chinese-black/50 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-antique-brass focus:outline-none focus:border-antique-brass/50 transition-all font-bold placeholder:text-white/20"
                placeholder="OPERATOR_X"
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-antique-brass/70 ml-1">Access Key</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-antique-brass/60 group-focus-within:text-antique-brass transition-colors" />
              <input
                type="password"
                required
                className="w-full bg-chinese-black/50 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-antique-brass focus:outline-none focus:border-antique-brass/50 transition-all font-bold placeholder:text-white/20"
                placeholder="••••••••"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
              />
            </div>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-red-400 text-[10px] font-black uppercase tracking-widest text-center py-2 px-4 bg-red-500/10 border border-red-500/20 rounded-lg"
            >
              {error}
            </motion.div>
          )}

          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-antique-brass text-chinese-black font-black uppercase tracking-[0.2em] py-5 rounded-2xl flex items-center justify-center gap-3 hover:shadow-[0_0_40px_rgba(207,157,123,0.4)] transition-all cursor-pointer group"
          >
            Authorize Session
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-[10px] text-antique-brass/40 font-black uppercase tracking-[0.2em]">
            Authorized Personnel Only
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
