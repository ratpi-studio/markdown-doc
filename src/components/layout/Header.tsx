import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Menu, Scroll, Sparkles, Zap } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { ThemeSelector } from './ThemeSelector';
import { Button } from '../ui/Button';
import { useTheme } from '../../hooks/useTheme';

interface HeaderProps {
  onMenuToggle: () => void;
  isMobile: boolean;
}

export function Header({ onMenuToggle, isMobile }: HeaderProps) {
  const { themeName } = useTheme();

  const getThemeConfig = () => {
    if (themeName === 'ultra-modern') {
      return {
        icon: Sparkles,
        title: 'Modern Docs',
        subtitle: 'Clean & Minimalist',
        bgPattern: 'bg-gradient-to-r from-blue-50 to-violet-50',
        borderClass: 'border-slate-200',
        shadowClass: 'shadow-sm',
        titleClass: 'font-semibold text-slate-900',
        subtitleClass: 'text-slate-600 font-medium',
        decorativeIcon: Sparkles,
        decorativeText: '✨ Ultra Clean Design ✨'
      };
    } else {
      return {
        icon: Scroll,
        title: 'Grimoire of Knowledge',
        subtitle: 'Ancient Wisdom & Arcane Lore',
        bgPattern: 'bg-parchment-texture',
        borderClass: 'border-gold-600',
        shadowClass: 'shadow-ancient',
        titleClass: 'font-gothic text-gold-400 animate-ancient-glow',
        subtitleClass: 'text-parchment-400 font-manuscript',
        decorativeIcon: BookOpen,
        decorativeText: '✦ Tome of Technical Mysteries ✦'
      };
    }
  };

  const config = getThemeConfig();
  const Icon = config.icon;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`sticky top-0 z-50 backdrop-blur-md border-b-2 ${config.borderClass} ${config.shadowClass}`}
      style={{
        backgroundColor: 'var(--theme-background)' + (themeName === 'ultra-modern' ? 'F0' : 'E6'),
        backgroundImage: themeName === 'ultra-modern' 
          ? 'linear-gradient(90deg, transparent 0%, rgba(59, 130, 246, 0.05) 50%, transparent 100%)'
          : `linear-gradient(90deg, transparent 0%, rgba(218, 165, 32, 0.1) 50%, transparent 100%), url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23DAA520" fill-opacity="0.1"%3E%3Ccircle cx="7" cy="7" r="1"/%3E%3Ccircle cx="53" cy="53" r="1"/%3E%3C/g%3E%3C/svg%3E')`
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            {isMobile && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onMenuToggle}
                className="p-2"
                style={{ color: 'var(--theme-primary)' }}
              >
                <Menu className="h-5 w-5" />
              </Button>
            )}
            
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div 
                className={`relative p-2 rounded-lg ${config.shadowClass}`}
                style={{
                  background: themeName === 'ultra-modern' 
                    ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)'
                    : 'linear-gradient(135deg, #f59e0b, #d97706)'
                }}
              >
                <div 
                  className={`absolute inset-0 rounded-lg opacity-20 ${themeName === 'ultra-modern' ? '' : 'animate-pulse'}`}
                  style={{
                    background: themeName === 'ultra-modern'
                      ? 'linear-gradient(135deg, #60a5fa, #a78bfa)'
                      : 'linear-gradient(135deg, #fbbf24, #6366f1)'
                  }}
                />
                <Icon 
                  className="h-6 w-6 relative z-10"
                  style={{ color: themeName === 'ultra-modern' ? '#ffffff' : '#f4f0e6' }}
                />
              </div>
              <div>
                <h1 className={`text-xl ${config.titleClass}`}>
                  {config.title}
                </h1>
                <p className={`text-xs ${config.subtitleClass}`}>
                  {config.subtitle}
                </p>
              </div>
            </motion.div>
          </div>

          <div className="flex items-center space-x-4">
            <motion.div
              className={`hidden md:flex items-center space-x-2 text-xs ${config.subtitleClass}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {themeName === 'ultra-modern' ? (
                <>
                  <Sparkles className="h-3 w-3" />
                  <span>{config.decorativeText}</span>
                  <Sparkles className="h-3 w-3" />
                </>
              ) : (
                <>
                  <span className="animate-parchment-flicker">✦</span>
                  <span>{config.decorativeText}</span>
                  <span className="animate-parchment-flicker">✦</span>
                </>
              )}
            </motion.div>
            <ThemeSelector />
            <ThemeToggle />
          </div>
        </div>
      </div>
      
      {/* Decorative border */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-px opacity-50"
        style={{
          background: themeName === 'ultra-modern'
            ? 'linear-gradient(to right, transparent, #3b82f6, transparent)'
            : 'linear-gradient(to right, transparent, #f59e0b, transparent)'
        }}
      />

      {/* Ultra modern scanning line effect */}
      {themeName === 'ultra-modern' && (
        <motion.div
          className="absolute bottom-0 left-0 h-px bg-blue-400 opacity-60"
          animate={{ width: ['0%', '100%', '0%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
    </motion.header>
  );
}