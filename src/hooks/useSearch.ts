import { useState, useMemo, useCallback } from 'react';
import Fuse from 'fuse.js';
import { DocSection, SearchResult } from '../types';
import { debounce } from '../lib/utils';

export function useSearch(sections: DocSection[]) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);

  // Flatten all sections for search
  const flattenedSections = useMemo(() => {
    const flatten = (sections: DocSection[]): DocSection[] => {
      return sections.reduce<DocSection[]>((acc, section) => {
        acc.push(section);
        if (section.children) {
          acc.push(...flatten(section.children));
        }
        return acc;
      }, []);
    };
    return flatten(sections);
  }, [sections]);

  // Configure Fuse.js for fuzzy search
  const fuse = useMemo(() => {
    return new Fuse(flattenedSections, {
      keys: [
        { name: 'title', weight: 0.4 },
        { name: 'content', weight: 0.3 },
        { name: 'metadata.description', weight: 0.2 },
        { name: 'metadata.tags', weight: 0.1 }
      ],
      threshold: 0.4,
      includeScore: true,
      includeMatches: true,
      minMatchCharLength: 2
    });
  }, [flattenedSections]);

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((query: string) => {
      if (!query.trim()) {
        setSearchResults([]);
        return;
      }

      const results = fuse.search(query);
      const searchResults: SearchResult[] = results.map(result => ({
        section: result.item,
        score: result.score || 0,
        matches: result.matches?.map(match => match.value || '') || []
      }));

      setSearchResults(searchResults);
    }, 300),
    [fuse]
  );

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    debouncedSearch(query);
  }, [debouncedSearch]);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
    setSearchResults([]);
  }, []);

  return {
    searchQuery,
    searchResults,
    handleSearch,
    clearSearch
  };
}