import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Ghost, Trophy, Medal, Calendar, Trash2 } from 'lucide-react';
import API_URL from '../config/api';

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await fetch(`${API_URL}/history`);
      const data = await response.json();
      setHistory(data);
    } catch (error) {
      console.error('Failed to fetch history:', error);
    } finally {
      setLoading(false);
    }
  };

  const archiveAll = async () => {
    if (window.confirm('Are you sure you want to archive all results?')) {
      try {
        await fetch(`${API_URL}/archive`, { method: 'POST' });
        fetchHistory();
      } catch (error) {
        console.error('Failed to archive:', error);
      }
    }
  };

  return (
    <div className="p-8 h-full overflow-y-auto custom-scrollbar">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-5xl mb-2">Battle Records</h1>
            <p className="text-antique-brass/40 uppercase tracking-[0.3em] text-xs font-black">
              Archives of previous neural confrontations
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={archiveAll}
            className="flex items-center gap-2 px-6 py-3 bg-antique-brass/10 border border-antique-brass/20 rounded-xl text-antique-brass font-black uppercase text-xs tracking-widest hover:bg-antique-brass/20 transition-all cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            Archive Records
          </motion.button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-antique-brass/20 border-t-antique-brass rounded-full animate-spin" />
          </div>
        ) : history.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-40 border border-dashed border-white/10 rounded-3xl">
            <Ghost className="w-20 h-20 text-antique-brass/10 mb-6" />
            <p className="text-antique-brass/30 font-black uppercase tracking-widest">No records found in the archive</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {history.map((record, index) => (
              <motion.div
                key={record.id || index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group p-6 rounded-3xl bg-dark-jungle border border-white/5 hover:border-antique-brass/30 transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-antique-brass/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <Calendar className="w-4 h-4 text-antique-brass/40" />
                      <span className="text-[10px] text-antique-brass/40 font-black uppercase tracking-widest">
                        {new Date(record.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <h3 className="text-xl mb-2 line-clamp-1 font-black">{record.prompt}</h3>
                    <div className="flex items-center gap-6">
                       <div className="flex flex-col">
                          <span className="text-[10px] text-antique-brass/30 font-black uppercase">Mistral Score</span>
                          <span className="text-lg font-space font-black text-antique-brass">{record.result.judge.mistral_score}/10</span>
                       </div>
                       <div className="h-8 w-px bg-white/5" />
                       <div className="flex flex-col">
                          <span className="text-[10px] text-antique-brass/30 font-black uppercase">Cohere Score</span>
                          <span className="text-lg font-space font-black text-antique-brass">{record.result.judge.cohere_score}/10</span>
                       </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                       <div className="text-[10px] text-antique-brass/40 font-black uppercase tracking-widest mb-1">Victor</div>
                       <div className={`text-2xl font-black italic tracking-tighter ${record.result.judge.winner === 'Tie' ? 'text-antique-brass/60' : 'text-antique-brass'}`}>
                         {record.result.judge.winner}
                       </div>
                    </div>
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${record.result.judge.winner === 'Tie' ? 'bg-white/5' : 'bg-antique-brass/10 border border-antique-brass/20'}`}>
                      {record.result.judge.winner === 'Tie' ? <Ghost className="w-8 h-8 text-white/20" /> : <Trophy className="w-8 h-8 text-antique-brass" />}
                    </div>
                  </div>

                  <button 
                    onClick={() => navigate('/solution', { state: { result: record.result, prompt: record.prompt } })}
                    className="md:opacity-0 group-hover:opacity-100 transition-opacity px-6 py-3 rounded-xl bg-white/5 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 cursor-pointer"
                  >
                    View Logs
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
