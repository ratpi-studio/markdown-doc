import React from 'react';
import { Sun, Moon, Flame } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';
import { Button } from '../ui/Button';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className="w-10 h-10 p-0 text-gold-400 hover:text-gold-300 hover:bg-shadow-800 border border-gold-700 hover:border-gold-500 transition-all duration-300"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <motion.div
        initial={false}
        animate={{ 
          rotate: theme === 'dark' ? 180 : 0,
          scale: theme === 'dark' ? 1.1 : 1
        }}
        transition={{ duration: 0.5, type: "spring" }}
        className="relative"
      >
        {theme === 'light' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <Flame className="h-4 w-4 text-gold-400" />
            <div className="absolute inset-0 animate-pulse">
              <Flame className="h-4 w-4 text-gold-300 opacity-50" />
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative mystical-glow"
          >
            <Moon className="h-4 w-4" />
            <div className="absolute -inset-1 bg-mystical-500 rounded-full opacity-20 animate-pulse"></div>
          </motion.div>
        )}
      </motion.div>
    </Button>
  );
}