import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { 
        y: -4, 
        scale: 1.02,
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.8), 0 0 20px rgba(218, 165, 32, 0.3)" 
      } : undefined}
      className={cn(
        "grimoire-card border border-gold-700 shadow-ancient overflow-hidden relative",
        className
      )}
    >
      {/* Mystical background pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23DAA520" fill-opacity="0.3"%3E%3Ccircle cx="7" cy="7" r="1"/%3E%3Ccircle cx="53" cy="53" r="1"/%3E%3Ccircle cx="13" cy="43" r="1"/%3E%3Ccircle cx="47" cy="17" r="1"/%3E%3C/g%3E%3C/svg%3E')`
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
      
      {/* Corner decorations */}
      <div className="absolute top-2 right-2 text-gold-400 text-xs opacity-30">✦</div>
      <div className="absolute bottom-2 left-2 text-mystical-400 text-xs opacity-30">✧</div>
    </motion.div>
  );
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("px-6 py-4 border-b border-gold-700 bg-gradient-to-r from-shadow-800 to-shadow-900", className)}>
      {children}
    </div>
  );
}

export function CardContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("px-6 py-4", className)}>
      {children}
    </div>
  );
}