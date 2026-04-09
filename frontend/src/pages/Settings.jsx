import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Moon, Sun, Monitor, Bell, Shield, LogOut, User, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const settingsSections = [
    {
      title: 'Appearance',
      items: [
        {
          label: 'Theme Mode',
          description: 'Switch between neural dark and daylight modes',
          icon: theme === 'dark' ? Moon : Sun,
          action: (
            <button
              onClick={toggleTheme}
              className="relative w-14 h-7 bg-jet rounded-full p-1 transition-colors"
            >
              <motion.div
                animate={{ x: theme === 'dark' ? 28 : 0 }}
                className="w-5 h-5 bg-antique-brass rounded-full"
              />
            </button>
          ),
        },
        {
          label: 'Interface Scaling',
          description: 'Adjust the density of the dashboard components',
          icon: Monitor,
          action: <span className="text-xs font-black text-antique-brass/40 uppercase">Compact</span>,
        },
      ],
    },
    {
      title: 'Security & Account',
      items: [
        {
          label: 'MFA Authentication',
          description: 'Secure your battle records with two-factor auth',
          icon: Shield,
          action: <span className="text-xs font-black text-antique-brass uppercase">Disabled</span>,
        },
        {
          label: 'Language',
          description: 'System language for logs and reports',
          icon: Globe,
          action: <span className="text-xs font-black text-antique-brass uppercase">English (US)</span>,
        },
      ],
    },
    {
      title: 'Data Management',
      items: [
        {
          label: 'Archive Records',
          description: 'Permanently archive all past neural battle results',
          icon: Shield,
          action: (
            <button
              onClick={async () => {
                if (window.confirm('Archive all results?')) {
                  await fetch('http://localhost:3000/archive', { method: 'POST' });
                  navigate('/history');
                }
              }}
              className="px-4 py-2 bg-antique-brass/10 border border-antique-brass/20 text-antique-brass rounded-lg text-xs font-black uppercase tracking-widest hover:bg-antique-brass/20 transition-all cursor-pointer"
            >
              Execute Archive
            </button>
          ),
        },
      ],
    },
    {
      title: 'Session Control',
      items: [
        {
          label: 'Active Session',
          description: `Log out of ${user?.username || 'Guest'} session`,
          icon: LogOut,
          action: (
            <button
              onClick={logout}
              className="px-4 py-2 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg text-xs font-black uppercase tracking-widest hover:bg-red-500/20 transition-all cursor-pointer"
            >
              Terminate
            </button>
          ),
        },
      ],
    },
  ];

  return (
    <div className="p-8 h-full overflow-y-auto custom-scrollbar">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h1 className="text-5xl mb-2">System Config</h1>
          <p className="text-antique-brass/40 uppercase tracking-[0.3em] text-xs font-black">
            Global parameters and user preferences
          </p>
        </div>

        <div className="space-y-12">
          {settingsSections.map((section, idx) => (
            <div key={idx} className="space-y-6">
              <h2 className="text-xl opacity-80 uppercase tracking-widest">{section.title}</h2>
              <div className="grid gap-4">
                {section.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="flex items-center justify-between p-6 rounded-2xl bg-dark-jungle border border-white/5"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                        <item.icon className="w-6 h-6 text-antique-brass" />
                      </div>
                      <div>
                        <div className="font-black uppercase text-sm tracking-wide mb-1 text-antique-brass">
                          {item.label}
                        </div>
                        <div className="text-xs text-antique-brass/40 font-medium">
                          {item.description}
                        </div>
                      </div>
                    </div>
                    <div>{item.action}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Settings;
