import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/navigation/Sidebar';
import { ContentArea } from './components/content/ContentArea';
import { ThemeProvider } from './components/providers/ThemeProvider';
import { useNavigation } from './hooks/useNavigation';
import { useSearch } from './hooks/useSearch';
import { useTheme } from './hooks/useTheme';
import { documentationData } from './data/documentation';

function AppContent() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { themeName } = useTheme();

  const {
    currentSection,
    currentSectionData,
    expandedSections,
    toggleExpanded,
    navigateToSection
  } = useNavigation(documentationData);

  const {
    searchQuery,
    searchResults,
    handleSearch,
    clearSearch
  } = useSearch(documentationData);

  // Handle responsive behavior
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (!mobile) {
        setIsSidebarOpen(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavigate = (sectionId: string) => {
    navigateToSection(sectionId);
    if (isMobile) {
      setIsSidebarOpen(false);
    }
    clearSearch();
  };

  const getBackgroundEffects = () => {
    if (themeName === 'ultra-modern') {
      return (
        <>
          {/* Ultra modern background effects */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl animate-smooth-bounce" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/3 rounded-full blur-3xl animate-smooth-bounce" style={{ animationDelay: '1s' }} />
          <div className="absolute top-3/4 left-1/2 w-48 h-48 bg-cyan-500/3 rounded-full blur-3xl animate-smooth-bounce" style={{ animationDelay: '2s' }} />
        </>
      );
    } else {
      return (
        <>
          {/* Dark Fantasy mystical background effects */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-mystical-600/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold-600/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-3/4 left-1/2 w-48 h-48 bg-crimson-600/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </>
      );
    }
  };

  return (
    <div 
      className="h-screen flex flex-col transition-all duration-500"
      style={{ 
        backgroundColor: 'var(--theme-background)',
        color: 'var(--theme-text)'
      }}
    >
      {/* Dynamic background effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {getBackgroundEffects()}
      </div>
      
      <Header 
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        isMobile={isMobile}
      />
      
      <div className="flex-1 flex overflow-hidden relative">
        <Sidebar
          sections={documentationData}
          currentSection={currentSection}
          expandedSections={expandedSections}
          searchQuery={searchQuery}
          searchResults={searchResults}
          onToggleExpanded={toggleExpanded}
          onNavigate={handleNavigate}
          onSearch={handleSearch}
          onClearSearch={clearSearch}
          isOpen={isSidebarOpen || !isMobile}
          onClose={() => setIsSidebarOpen(false)}
          isMobile={isMobile}
        />
        
        <main className="flex-1 overflow-y-auto relative">
          <ContentArea section={currentSectionData} />
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="min-h-screen"
      >
        <AppContent />
      </motion.div>
    </ThemeProvider>
  );
}

export default App;