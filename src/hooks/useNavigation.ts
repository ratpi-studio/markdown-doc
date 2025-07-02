import { useState, useEffect, useCallback } from 'react';
import { DocSection } from '../types';

export function useNavigation(sections: DocSection[]) {
  const [currentSection, setCurrentSection] = useState<string | null>(null);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  // Initialize with first section
  useEffect(() => {
    if (sections.length > 0 && !currentSection) {
      const firstSection = sections[0];
      const firstChild = firstSection.children?.[0];
      setCurrentSection(firstChild?.id || firstSection.id);
    }
  }, [sections, currentSection]);

  const toggleExpanded = useCallback((sectionId: string) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(sectionId)) {
        newSet.delete(sectionId);
      } else {
        newSet.add(sectionId);
      }
      return newSet;
    });
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    setCurrentSection(sectionId);
    
    // Auto-expand parent sections
    const findParentPath = (sections: DocSection[], targetId: string, path: string[] = []): string[] | null => {
      for (const section of sections) {
        const currentPath = [...path, section.id];
        
        if (section.id === targetId) {
          return currentPath;
        }
        
        if (section.children) {
          const childPath = findParentPath(section.children, targetId, currentPath);
          if (childPath) {
            return childPath;
          }
        }
      }
      return null;
    };

    const parentPath = findParentPath(sections, sectionId);
    if (parentPath) {
      setExpandedSections(prev => {
        const newSet = new Set(prev);
        parentPath.forEach(id => newSet.add(id));
        return newSet;
      });
    }
  }, [sections]);

  // Find current section data
  const getCurrentSection = useCallback((sections: DocSection[], id: string): DocSection | null => {
    for (const section of sections) {
      if (section.id === id) {
        return section;
      }
      if (section.children) {
        const found = getCurrentSection(section.children, id);
        if (found) return found;
      }
    }
    return null;
  }, []);

  const currentSectionData = currentSection ? getCurrentSection(sections, currentSection) : null;

  return {
    currentSection,
    currentSectionData,
    expandedSections,
    toggleExpanded,
    navigateToSection
  };
}