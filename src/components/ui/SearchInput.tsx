import React from 'react';
import { Search, X, Sparkles, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';
import { useTheme } from '../../hooks/useTheme';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  placeholder?: string;
  className?: string;
}

export function SearchInput({ 
  value, 
  onChange, 
  onClear, 
  placeholder = "Search the ancient texts...",
  className 
}: SearchInputProps) {
  const { themeName } = useTheme();

  const getThemeConfig = () => {
    if (themeName === 'cyberpunk') {
      return {
        glowColors: 'from-neon-green-600 via-neon-blue-500 to-neon-green-600',
        bgColor: 'bg-cyber-dark',
        borderColor: 'border-neon-green-700',
        textColor: 'text-white',
        placeholderColor: 'placeholder-neon-blue-400',
        iconColor: 'text-neon-green-400',
        clearIconColor: 'text-neon-green-400 hover:text-neon-green-300',
        sparkleIcon: Zap,
        sparkleColors: ['text-neon-green-400', 'text-neon-blue-400'],
        fontClass: 'font-tech'
      };
    } else {
      return {
        glowColors: 'from-gold-600 via-mystical-500 to-gold-600',
        bgColor: 'bg-shadow-800',
        borderColor: 'border-gold-700',
        textColor: 'text-parchment-100',
        placeholderColor: 'placeholder-parchment-500',
        iconColor: 'text-gold-400',
        clearIconColor: 'text-gold-400 hover:text-gold-300',
        sparkleIcon: Sparkles,
        sparkleColors: ['text-mystical-400', 'text-gold-400'],
        fontClass: 'font-body'
      };
    }
  };

  const config = getThemeConfig();
  const SparkleIcon = config.sparkleIcon;

  return (
    <div className={cn("relative group", className)}>
      {/* Mystical/Cyber glow background */}
      <div className={`absolute -inset-1 bg-gradient-to-r ${config.glowColors} rounded-lg opacity-20 group-focus-within:opacity-40 transition-opacity duration-300 blur-sm`} />
      
      <div className={`relative ${config.bgColor} border ${config.borderColor} rounded-lg overflow-hidden`}>
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <motion.div
            animate={themeName === 'cyberpunk' ? { 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            } : { 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Search className={`h-4 w-4 ${config.iconColor}`} />
          </motion.div>
        </div>
        
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full pl-10 pr-10 py-2 bg-transparent ${config.textColor} ${config.placeholderColor} focus:outline-none focus:ring-2 ${
            themeName === 'cyberpunk' 
              ? 'focus:ring-neon-green-500 focus:border-neon-green-400' 
              : 'focus:ring-mystical-500 focus:border-mystical-400'
          } transition-all duration-300 ${config.fontClass}`}
          style={{
            textShadow: '1px 1px 2px rgba(0, 0, 0, 0.5)'
          }}
        />
        
        <AnimatePresence>
          {value && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8, rotate: -90 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 90 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClear}
              className={`absolute inset-y-0 right-0 pr-3 flex items-center ${config.clearIconColor} transition-colors`}
            >
              <X className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Magical sparkles when focused */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-focus-within:opacity-100 transition-opacity duration-500">
          <motion.div
            className="absolute top-1 left-2"
            animate={{ 
              scale: [0, 1, 0],
              opacity: [0, 1, 0]
            }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity,
              delay: 0
            }}
          >
            <SparkleIcon className={`h-2 w-2 ${config.sparkleColors[0]}`} />
          </motion.div>
          <motion.div
            className="absolute bottom-1 right-8"
            animate={{ 
              scale: [0, 1, 0],
              opacity: [0, 1, 0]
            }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity,
              delay: 0.5
            }}
          >
            <SparkleIcon className={`h-2 w-2 ${config.sparkleColors[1]}`} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}