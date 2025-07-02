import React from 'react';
import { Flame, Sparkles, Palette } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';
import { Button } from '../ui/Button';
import { ThemeName } from '../../types';

export function ThemeSelector() {
  const { themeName, setThemeName } = useTheme();
  const [isOpen, setIsOpen] = React.useState(false);

  const themes = [
    {
      name: 'dark-fantasy' as ThemeName,
      displayName: 'Dark Fantasy',
      icon: Flame,
      color: '#f59e0b',
      description: 'Ancient grimoire style'
    },
    {
      name: 'ultra-modern' as ThemeName,
      displayName: 'Ultra Modern',
      icon: Sparkles,
      color: '#3b82f6',
      description: 'Clean & minimalist'
    }
  ];

  const currentTheme = themes.find(t => t.name === themeName) || themes[0];
  const CurrentIcon = currentTheme.icon;

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 p-0 relative overflow-hidden group"
        style={{
          color: currentTheme.color,
          borderColor: currentTheme.color + '50'
        }}
      >
        <motion.div
          animate={{ 
            rotate: isOpen ? 180 : 0,
            scale: isOpen ? 1.1 : 1
          }}
          transition={{ duration: 0.3 }}
          className="relative z-10"
        >
          <CurrentIcon className="h-4 w-4" />
        </motion.div>
        
        {/* Theme-specific effects */}
        {themeName === 'dark-fantasy' && (
          <div className="absolute inset-0 bg-gradient-to-r from-gold-600/20 to-mystical-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        )}
        {themeName === 'ultra-modern' && (
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-violet-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        )}
      </Button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -10 }}
              className="absolute right-0 top-12 z-50 w-64 p-4 rounded-lg border shadow-lg"
              style={{
                backgroundColor: 'var(--theme-surface)',
                borderColor: 'var(--theme-border)',
                boxShadow: themeName === 'dark-fantasy' 
                  ? '0 10px 40px rgba(0, 0, 0, 0.9), 0 0 20px rgba(218, 165, 32, 0.3)'
                  : '0 10px 40px rgba(0, 0, 0, 0.1), 0 0 20px rgba(59, 130, 246, 0.1)'
              }}
            >
              <div className="flex items-center space-x-2 mb-3">
                <Palette className="h-4 w-4" style={{ color: 'var(--theme-primary)' }} />
                <h3 className="text-sm font-medium" style={{ color: 'var(--theme-text)' }}>
                  Choose Theme
                </h3>
              </div>

              <div className="space-y-2">
                {themes.map((theme) => {
                  const Icon = theme.icon;
                  const isSelected = theme.name === themeName;
                  
                  return (
                    <motion.button
                      key={theme.name}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setThemeName(theme.name);
                        setIsOpen(false);
                      }}
                      className="w-full p-3 rounded-lg border transition-all duration-300 text-left relative overflow-hidden group"
                      style={{
                        backgroundColor: isSelected ? theme.color + '20' : 'transparent',
                        borderColor: isSelected ? theme.color : 'var(--theme-border)' + '50',
                        color: 'var(--theme-text)'
                      }}
                    >
                      <div className="flex items-center space-x-3">
                        <div 
                          className="p-2 rounded-lg"
                          style={{ 
                            backgroundColor: theme.color + '20',
                            color: theme.color
                          }}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-sm">{theme.displayName}</div>
                          <div 
                            className="text-xs opacity-70"
                            style={{ color: 'var(--theme-text-secondary)' }}
                          >
                            {theme.description}
                          </div>
                        </div>
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: theme.color }}
                          />
                        )}
                      </div>

                      {/* Theme-specific hover effects */}
                      {theme.name === 'dark-fantasy' && (
                        <div className="absolute inset-0 bg-gradient-to-r from-gold-600/10 to-mystical-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      )}
                      {theme.name === 'ultra-modern' && (
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}