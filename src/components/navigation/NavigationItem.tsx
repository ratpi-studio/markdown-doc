import React from 'react';
import { ChevronRight, ChevronDown, FileText, Scroll, BookOpen, Database, Folder, File } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { DocSection } from '../../types';
import { cn } from '../../lib/utils';
import { useTheme } from '../../hooks/useTheme';

interface NavigationItemProps {
  section: DocSection;
  currentSection: string | null;
  expandedSections: Set<string>;
  onToggleExpanded: (id: string) => void;
  onNavigate: (id: string) => void;
  depth?: number;
}

export function NavigationItem({
  section,
  currentSection,
  expandedSections,
  onToggleExpanded,
  onNavigate,
  depth = 0
}: NavigationItemProps) {
  const { themeName } = useTheme();
  const isExpanded = expandedSections.has(section.id);
  const isCurrent = currentSection === section.id;
  const hasChildren = section.children && section.children.length > 0;

  const getThemeConfig = () => {
    if (themeName === 'ultra-modern') {
      return {
        parentIcon: Folder,
        childIcon: Folder,
        fileIcon: File,
        borderColor: 'border-slate-200',
        hoverBg: 'hover:bg-slate-50',
        currentBg: 'bg-blue-50 border-blue-200 text-blue-700',
        iconColor: 'text-blue-500',
        textColor: 'text-blue-700 font-medium',
        normalTextColor: 'text-slate-700 group-hover:text-slate-900',
        sparkle: '•',
        sparkleColor: 'text-blue-400',
        glowBg: 'from-blue-500/10 to-violet-500/10',
        connectingLine: 'from-slate-300 to-transparent'
      };
    } else {
      return {
        parentIcon: BookOpen,
        childIcon: Scroll,
        fileIcon: FileText,
        borderColor: 'border-gold-600',
        hoverBg: 'hover:bg-gradient-to-r hover:from-shadow-700 hover:to-shadow-800',
        currentBg: 'bg-gradient-to-r from-gold-800/50 to-gold-700/30 border-gold-500 shadow-mystical',
        iconColor: 'text-gold-400',
        textColor: 'text-gold-300 font-gothic',
        normalTextColor: 'text-parchment-300 group-hover:text-parchment-100',
        sparkle: '✦',
        sparkleColor: 'text-mystical-400',
        glowBg: 'from-gold-600/20 to-mystical-600/20',
        connectingLine: 'from-gold-600 to-transparent'
      };
    }
  };

  const config = getThemeConfig();

  const handleClick = () => {
    if (hasChildren) {
      onToggleExpanded(section.id);
    }
    if (section.content || !hasChildren) {
      onNavigate(section.id);
    }
  };

  const getIcon = () => {
    if (hasChildren) {
      return depth === 0 ? config.parentIcon : config.childIcon;
    }
    return config.fileIcon;
  };

  const Icon = getIcon();

  return (
    <div>
      <motion.button
        whileHover={{ x: themeName === 'ultra-modern' ? 2 : 4, scale: themeName === 'ultra-modern' ? 1.01 : 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleClick}
        className={cn(
          "w-full text-left px-3 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2 group relative overflow-hidden",
          `border border-transparent hover:border-${themeName === 'ultra-modern' ? 'slate-200' : 'gold-600'}`,
          isCurrent && config.currentBg,
          !isCurrent && config.hoverBg,
          depth > 0 && "ml-4",
          themeName === 'ultra-modern' && "hover:shadow-sm"
        )}
        style={{ paddingLeft: `${depth * 16 + 12}px` }}
      >
        {/* Background glow effect */}
        <div className={cn(
          `absolute inset-0 bg-gradient-to-r ${config.glowBg} opacity-0 transition-opacity duration-300`,
          isCurrent && "opacity-100"
        )} />
        
        {hasChildren ? (
          <motion.div
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ duration: 0.3, type: "spring" }}
            className="relative z-10"
          >
            <ChevronRight className={`h-4 w-4 ${config.iconColor}`} />
          </motion.div>
        ) : (
          <Icon className={`h-4 w-4 ${config.iconColor} relative z-10`} />
        )}
        
        <span className={cn(
          "text-sm font-medium flex-1 relative z-10 transition-colors duration-300",
          isCurrent 
            ? config.textColor
            : config.normalTextColor,
          depth === 0 && themeName === 'dark-fantasy' && "font-gothic",
          themeName === 'ultra-modern' && "font-medium"
        )}>
          {section.title}
        </span>

        {/* Theme-specific indicator for current item */}
        {isCurrent && (
          <motion.div
            className="absolute right-2 top-1/2 transform -translate-y-1/2"
            animate={themeName === 'ultra-modern' ? { 
              scale: [1, 1.1, 1],
              opacity: [0.7, 1, 0.7]
            } : { 
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5],
              rotate: [0, 180, 360]
            }}
            transition={{ 
              duration: themeName === 'ultra-modern' ? 2 : 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <span className={`${config.sparkleColor} text-xs`}>{config.sparkle}</span>
          </motion.div>
        )}
      </motion.button>

      <AnimatePresence>
        {hasChildren && isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="mt-1 space-y-1 relative">
              {/* Connecting line for nested items */}
              <div 
                className={`absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b ${config.connectingLine} opacity-30`}
                style={{ left: `${depth * 16 + 24}px` }}
              />
              {section.children!.map((child) => (
                <NavigationItem
                  key={child.id}
                  section={child}
                  currentSection={currentSection}
                  expandedSections={expandedSections}
                  onToggleExpanded={onToggleExpanded}
                  onNavigate={onNavigate}
                  depth={depth + 1}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}