import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Scroll, Search, Folder, Database } from 'lucide-react';
import { DocSection } from '../../types';
import { SearchInput } from '../ui/SearchInput';
import { NavigationItem } from './NavigationItem';
import { SearchResults } from './SearchResults';
import { Button } from '../ui/Button';
import { useTheme } from '../../hooks/useTheme';

interface SidebarProps {
  sections: DocSection[];
  currentSection: string | null;
  expandedSections: Set<string>;
  searchQuery: string;
  searchResults: any[];
  onToggleExpanded: (id: string) => void;
  onNavigate: (id: string) => void;
  onSearch: (query: string) => void;
  onClearSearch: () => void;
  isOpen: boolean;
  onClose: () => void;
  isMobile: boolean;
}

export function Sidebar({
  sections,
  currentSection,
  expandedSections,
  searchQuery,
  searchResults,
  onToggleExpanded,
  onNavigate,
  onSearch,
  onClearSearch,
  isOpen,
  onClose,
  isMobile
}: SidebarProps) {
  const { themeName } = useTheme();

  const getThemeConfig = () => {
    if (themeName === 'ultra-modern') {
      return {
        icon: Folder,
        title: 'Navigation',
        searchPlaceholder: 'Search documentation...',
        footerText: 'Modern Documentation',
        borderClass: 'border-slate-200',
        bgGradient: 'from-slate-50 to-white',
        textClass: 'text-slate-900 font-semibold',
        footerClass: 'text-slate-500 font-medium'
      };
    } else {
      return {
        icon: Scroll,
        title: 'Table of Contents',
        searchPlaceholder: 'Search the grimoire...',
        footerText: 'Ancient Knowledge Awaits',
        borderClass: 'border-gold-700',
        bgGradient: 'from-shadow-800 to-shadow-900',
        textClass: 'ancient-text',
        footerClass: 'text-parchment-500 font-manuscript'
      };
    }
  };

  const config = getThemeConfig();
  const Icon = config.icon;

  const sidebarContent = (
    <>
      <div className={`p-4 border-b-2 ${config.borderClass} bg-gradient-to-r ${config.bgGradient}`}>
        <div className="flex items-center justify-between mb-4">
          <motion.div 
            className="flex items-center space-x-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Icon className={`h-5 w-5 ${themeName === 'ultra-modern' ? 'text-blue-500' : 'text-gold-400 animate-mystical-float'}`} />
            <h2 className={`text-lg ${themeName === 'ultra-modern' ? 'font-semibold' : 'font-gothic'} ${config.textClass}`}>
              {config.title}
            </h2>
          </motion.div>
          {isMobile && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onClose} 
              className={`p-1 ${themeName === 'ultra-modern' ? 'text-slate-500 hover:text-slate-700 hover:bg-slate-100' : 'text-gold-400 hover:text-gold-300 hover:bg-shadow-700'}`}
            >
              <X className="h-5 w-5" />
            </Button>
          )}
        </div>
        
        <SearchInput
          value={searchQuery}
          onChange={onSearch}
          onClear={onClearSearch}
          placeholder={config.searchPlaceholder}
          className={themeName === 'ultra-modern' ? 'modern-search' : 'dark-fantasy-search'}
        />
      </div>

      <div className="flex-1 overflow-y-auto p-4 stone-texture">
        <AnimatePresence mode="wait">
          {searchQuery ? (
            <motion.div
              key="search-results"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <SearchResults
                results={searchResults}
                onResultClick={onNavigate}
                query={searchQuery}
              />
            </motion.div>
          ) : (
            <motion.div
              key="navigation"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-2"
            >
              {sections.map((section, index) => (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <NavigationItem
                    section={section}
                    currentSection={currentSection}
                    expandedSections={expandedSections}
                    onToggleExpanded={onToggleExpanded}
                    onNavigate={onNavigate}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Decorative footer */}
      <div className={`p-4 border-t-2 ${config.borderClass} bg-gradient-to-r ${config.bgGradient}`}>
        <div className={`text-center text-xs ${config.footerClass}`}>
          <motion.div
            className="flex items-center justify-center space-x-2"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            {themeName === 'ultra-modern' ? (
              <>
                <span>•</span>
                <span>{config.footerText}</span>
                <span>•</span>
              </>
            ) : (
              <>
                <span>✦</span>
                <span>{config.footerText}</span>
                <span>✦</span>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </>
  );

  if (isMobile) {
    return (
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className={`fixed left-0 top-0 bottom-0 w-80 grimoire-card border-r-2 ${config.borderClass} z-50 flex flex-col shadow-deep`}
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    );
  }

  return (
    <aside className={`w-80 grimoire-card border-r-2 ${config.borderClass} flex flex-col h-full shadow-deep`}>
      {sidebarContent}
    </aside>
  );
}