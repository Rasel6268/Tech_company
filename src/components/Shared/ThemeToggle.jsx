"use client";

import { useTheme } from '@/context/ThemeProvider';
import { Moon, Sun } from 'lucide-react';

const ThemeToggle = ({scrolled}) => {
  const { theme, toggleTheme } = useTheme();
 
  return (
    <button
      onClick={toggleTheme}
      className="relative p-2 rounded-lg bg-secondary-100 dark:bg-secondary-800 hover:bg-secondary-200 dark:hover:bg-secondary-700 transition-colors"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <div className="relative w-5 h-5">
        <Sun className={`w-5 h-5 text-amber-500 transition-all duration-300 ${
          theme === 'dark' ? 'rotate-0 opacity-100' : 'rotate-90 opacity-0'
        }`} />
        <Moon className={`absolute top-0 left-0 w-5 h-5 transition-all duration-300 ${
          theme === 'light' ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'
        } ${scrolled ? "text-black" : "text-white"}`} />
      </div>
    </button>
  );
};

export default ThemeToggle;