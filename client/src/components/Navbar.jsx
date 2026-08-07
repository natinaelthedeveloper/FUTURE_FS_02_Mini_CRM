import React from 'react';
import { Sun, Moon, LogOut, ShieldCheck, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar({ user, onLogout }) {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <header className="border-b border-stone-200 dark:border-stone-800 bg-white/80 dark:bg-[#141211]/90 backdrop-blur-md sticky top-0 z-40 transition-colors">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-amber-700 dark:bg-amber-600 text-white rounded-xl flex items-center justify-center shadow-md shadow-amber-900/20">
            <ShieldCheck size={20} />
          </div>
          <div>
            <span className="font-extrabold text-lg tracking-tight text-stone-900 dark:text-stone-100">
              Mini<span className="text-amber-700 dark:text-amber-500">CRM</span>
            </span>
            <span className="hidden sm:inline-block ml-2 text-[10px] font-semibold px-2 py-0.5 bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400 rounded-md">
              v2.0
            </span>
          </div>
        </div>

        {/* User & Theme Controls */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            type="button"
            className="p-2 rounded-xl text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-amber-400 hover:bg-stone-100 dark:hover:bg-stone-800 transition cursor-pointer"
            title="Toggle Light/Dark Theme"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Admin Badge */}
          {user && (
            <div className="flex items-center gap-2.5 px-3 py-1.5 bg-stone-100 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700/60 rounded-xl">
              <div className="w-6 h-6 rounded-lg bg-amber-700 dark:bg-amber-600 text-white flex items-center justify-center text-xs font-bold">
                {user.name ? user.name.charAt(0).toUpperCase() : <User size={13} />}
              </div>
              <span className="text-xs font-medium text-stone-800 dark:text-stone-200">
                {user.name}
              </span>
            </div>
          )}

          {/* Logout Button */}
          <button
            onClick={onLogout}
            type="button"
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/50 border border-rose-200 dark:border-rose-900/40 rounded-xl transition cursor-pointer"
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}