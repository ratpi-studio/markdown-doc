import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'mystical';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  className, 
  children, 
  ...props 
}: ButtonProps) {
  const baseClasses = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-mystical-500 focus:ring-offset-2 focus:ring-offset-shadow-900 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden";
  
  const variants = {
    primary: "bg-gradient-to-r from-gold-600 to-gold-700 text-parchment-100 hover:from-gold-500 hover:to-gold-600 shadow-ancient hover:shadow-mystical border border-gold-500",
    secondary: "bg-gradient-to-r from-shadow-700 to-shadow-800 text-parchment-200 hover:from-shadow-600 hover:to-shadow-700 border border-gold-700 hover:border-gold-500",
    ghost: "text-parchment-300 hover:bg-gradient-to-r hover:from-shadow-800 hover:to-shadow-700 hover:text-parchment-100 border border-transparent hover:border-gold-700",
    outline: "border border-gold-600 text-gold-400 hover:bg-gradient-to-r hover:from-gold-800 hover:to-gold-900 hover:text-parchment-100 hover:border-gold-500",
    mystical: "bg-gradient-to-r from-mystical-600 to-mystical-700 text-parchment-100 hover:from-mystical-500 hover:to-mystical-600 shadow-mystical border border-mystical-500"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm font-body",
    md: "px-4 py-2 text-sm font-body",
    lg: "px-6 py-3 text-base font-gothic"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(baseClasses, variants[variant], sizes[size], className)}
      {...props}
    >
      {/* Mystical glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 hover:opacity-10 transition-opacity duration-300 transform -skew-x-12" />
      
      {/* Content */}
      <span className="relative z-10 flex items-center space-x-2">
        {children}
      </span>
      
      {/* Sparkle effects for mystical variant */}
      {variant === 'mystical' && (
        <>
          <motion.div
            className="absolute top-1 right-2 text-xs"
            animate={{ 
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              delay: 0
            }}
          >
            ✦
          </motion.div>
          <motion.div
            className="absolute bottom-1 left-2 text-xs"
            animate={{ 
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              delay: 1
            }}
          >
            ✧
          </motion.div>
        </>
      )}
    </motion.button>
  );
}