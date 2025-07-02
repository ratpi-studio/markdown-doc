import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Tag, User, BookOpen, Scroll, Sparkles, FileText, Monitor } from 'lucide-react';
import { DocSection } from '../../types';
import { MarkdownRenderer } from './MarkdownRenderer';
import { TableOfContents } from './TableOfContents';
import { Card, CardContent } from '../ui/Card';
import { useTheme } from '../../hooks/useTheme';

interface ContentAreaProps {
  section: DocSection | null;
}

export function ContentArea({ section }: ContentAreaProps) {
  const { themeName } = useTheme();

  const getThemeConfig = () => {
    if (themeName === 'ultra-modern') {
      return {
        icon: FileText,
        title: 'Documentation',
        subtitle: 'Modern Knowledge Base',
        decorativeIcon: Sparkles,
        decorativeText: '✨ Clean & Organized ✨',
        emptyStateIcon: Monitor,
        emptyStateTitle: 'Welcome to Documentation',
        emptyStateDescription: 'Select a topic from the sidebar to explore our comprehensive documentation. Each section contains detailed information to help you get started.',
        sparkles: ['✨', '💫', '✨'],
        chapterIcon: FileText,
        chapterTitle: 'Documentation Section',
        chapterDescription: 'This section contains multiple topics. Select a specific page from the navigation to view its content.'
      };
    } else {
      return {
        icon: BookOpen,
        title: 'Ancient Grimoire',
        subtitle: 'Tome of Mystical Knowledge',
        decorativeIcon: Sparkles,
        decorativeText: '✦ Tome of Technical Mysteries ✦',
        emptyStateIcon: BookOpen,
        emptyStateTitle: 'Welcome, Seeker of Knowledge',
        emptyStateDescription: 'Choose a tome from the ancient library to unveil the mysteries within. Each scroll contains wisdom gathered from the depths of technical knowledge.',
        sparkles: ['✦', '✧', '✦'],
        chapterIcon: Scroll,
        chapterTitle: 'Ancient Chapter',
        chapterDescription: 'This chapter contains multiple scrolls. Select a specific tome from the navigation to begin your journey through its contents.'
      };
    }
  };

  const config = getThemeConfig();
  const Icon = config.icon;
  const DecorativeIcon = config.decorativeIcon;
  const EmptyStateIcon = config.emptyStateIcon;
  const ChapterIcon = config.chapterIcon;

  if (!section) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 stone-texture">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-md"
        >
          <motion.div
            className="relative mb-8"
            animate={themeName === 'ultra-modern' ? {
              scale: [1, 1.05, 1]
            } : { 
              rotateY: [0, 360],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: themeName === 'ultra-modern' ? 3 : 4, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className={`absolute inset-0 ${themeName === 'ultra-modern' ? 'bg-gradient-to-r from-blue-500 to-violet-500' : 'bg-gradient-to-r from-gold-600 to-mystical-600'} rounded-full opacity-20 blur-xl`} />
            <EmptyStateIcon className={`h-20 w-20 ${themeName === 'ultra-modern' ? 'text-blue-500' : 'text-gold-400 animate-ancient-glow'} mx-auto relative z-10`} />
            <div className="absolute -top-2 -right-2">
              <DecorativeIcon className={`h-6 w-6 ${themeName === 'ultra-modern' ? 'text-violet-500' : 'text-mystical-400'} animate-pulse`} />
            </div>
          </motion.div>
          
          <motion.h2 
            className={`text-3xl ${themeName === 'ultra-modern' ? 'font-semibold text-slate-900' : 'font-gothic ancient-text'} mb-4`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {config.emptyStateTitle}
          </motion.h2>
          
          <motion.p 
            className={`${themeName === 'ultra-modern' ? 'text-slate-600 font-medium' : 'text-parchment-400 font-body'} leading-relaxed`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{ textShadow: themeName === 'ultra-modern' ? 'none' : '1px 1px 2px rgba(0, 0, 0, 0.7)' }}
          >
            {config.emptyStateDescription}
          </motion.p>
          
          <motion.div
            className={`mt-6 flex justify-center space-x-4 ${themeName === 'ultra-modern' ? 'text-blue-500' : 'text-mystical-400'}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {config.sparkles.map((sparkle, index) => (
              <motion.span
                key={index}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
              >
                {sparkle}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    );
  }

  if (!section.content) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 stone-texture">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <motion.div
            className="relative mb-6"
            animate={themeName === 'ultra-modern' ? 
              { scale: [1, 1.05, 1] } :
              { rotate: [0, 5, -5, 0] }
            }
            transition={{ duration: 3, repeat: Infinity }}
          >
            <ChapterIcon className={`h-16 w-16 ${themeName === 'ultra-modern' ? 'text-blue-500' : 'text-gold-400 animate-mystical-float'} mx-auto`} />
            <div className={`absolute -inset-2 ${themeName === 'ultra-modern' ? 'bg-blue-600/20' : 'bg-gold-600/20'} rounded-full blur-lg`} />
          </motion.div>
          
          <h2 className={`text-2xl ${themeName === 'ultra-modern' ? 'font-semibold text-slate-900' : 'font-gothic ancient-text'} mb-3`}>
            {section.title}
          </h2>
          <p className={`${themeName === 'ultra-modern' ? 'text-slate-600 font-medium' : 'text-parchment-400 font-body'}`}>
            {config.chapterDescription}
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex">
      <div className="flex-1 p-6 lg:p-8 stone-texture">
        <AnimatePresence mode="wait">
          <motion.article
            key={section.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            {/* Metadata Header */}
            {section.metadata && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className={`mb-8 grimoire-card ${themeName === 'ultra-modern' ? 'border-slate-200' : 'border-gold-700'}`}>
                  <CardContent className="p-6">
                    <div className={`flex flex-wrap items-center gap-4 text-sm ${themeName === 'ultra-modern' ? 'text-slate-600' : 'text-parchment-400'}`}>
                      {section.metadata.lastModified && (
                        <motion.div 
                          className="flex items-center space-x-2"
                          whileHover={{ scale: 1.05 }}
                        >
                          <Clock className={`h-4 w-4 ${themeName === 'ultra-modern' ? 'text-blue-500' : 'text-gold-400'}`} />
                          <span className={themeName === 'ultra-modern' ? 'font-medium' : 'font-body'}>
                            {themeName === 'ultra-modern' ? 'Updated' : 'Inscribed'} {new Date(section.metadata.lastModified).toLocaleDateString()}
                          </span>
                        </motion.div>
                      )}
                      
                      {section.metadata.author && (
                        <motion.div 
                          className="flex items-center space-x-2"
                          whileHover={{ scale: 1.05 }}
                        >
                          <User className={`h-4 w-4 ${themeName === 'ultra-modern' ? 'text-violet-500' : 'text-mystical-400'}`} />
                          <span className={themeName === 'ultra-modern' ? 'font-medium' : 'font-body'}>{section.metadata.author}</span>
                        </motion.div>
                      )}
                      
                      {section.metadata.tags && section.metadata.tags.length > 0 && (
                        <motion.div 
                          className="flex items-center space-x-2"
                          whileHover={{ scale: 1.05 }}
                        >
                          <Tag className={`h-4 w-4 ${themeName === 'ultra-modern' ? 'text-blue-500' : 'text-gold-400'}`} />
                          <div className="flex flex-wrap gap-1">
                            {section.metadata.tags.map((tag, index) => (
                              <motion.span
                                key={tag}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.1 * index }}
                                className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                  themeName === 'ultra-modern' 
                                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                    : 'bg-gradient-to-r from-mystical-800 to-mystical-900 text-mystical-300 border border-mystical-600'
                                }`}
                              >
                                {tag}
                              </motion.span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </div>
                    
                    {section.metadata.description && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className={`mt-4 p-4 ${
                          themeName === 'ultra-modern'
                            ? 'bg-blue-50 border border-blue-200 rounded-lg'
                            : 'bg-gradient-to-r from-mystical-900/30 to-shadow-800/30 border border-mystical-700 rounded-lg'
                        }`}
                      >
                        <p className={`${themeName === 'ultra-modern' ? 'text-blue-800 font-medium' : 'text-parchment-300 font-body'} leading-relaxed italic`}>
                          "{section.metadata.description}"
                        </p>
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className={`grimoire-card ${themeName === 'ultra-modern' ? 'border-slate-200' : 'border-gold-700'} p-8`}
            >
              <MarkdownRenderer content={section.content} />
            </motion.div>
          </motion.article>
        </AnimatePresence>
      </div>

      {/* Table of Contents - Desktop Only */}
      <div className="hidden xl:block w-64 p-6">
        <TableOfContents content={section.content} />
      </div>
    </div>
  );
}