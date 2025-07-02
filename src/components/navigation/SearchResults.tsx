import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Search } from 'lucide-react';
import { SearchResult } from '../../types';
import { cn } from '../../lib/utils';

interface SearchResultsProps {
  results: SearchResult[];
  onResultClick: (sectionId: string) => void;
  query: string;
}

export function SearchResults({ results, onResultClick, query }: SearchResultsProps) {
  if (results.length === 0 && query) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <Search className="h-8 w-8 text-neutral-400 mb-3" />
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          No results found for "{query}"
        </p>
        <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">
          Try adjusting your search terms
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
          Search Results
        </h3>
        <span className="text-xs text-neutral-500 dark:text-neutral-400">
          {results.length} result{results.length !== 1 ? 's' : ''}
        </span>
      </div>

      {results.map((result, index) => (
        <SearchResultItem
          key={result.section.id}
          result={result}
          onClick={() => onResultClick(result.section.id)}
          query={query}
          index={index}
        />
      ))}
    </div>
  );
}

interface SearchResultItemProps {
  result: SearchResult;
  onClick: () => void;
  query: string;
  index: number;
}

function SearchResultItem({ result, onClick, query, index }: SearchResultItemProps) {
  const highlightText = (text: string, query: string) => {
    if (!query) return text;
    
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return parts.map((part, i) => (
      <span
        key={i}
        className={cn(
          part.toLowerCase() === query.toLowerCase() 
            ? "bg-yellow-200 dark:bg-yellow-800 text-yellow-900 dark:text-yellow-100 px-0.5 rounded" 
            : ""
        )}
      >
        {part}
      </span>
    ));
  };

  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ x: 2 }}
      onClick={onClick}
      className="w-full text-left p-3 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 border border-transparent hover:border-neutral-200 dark:hover:border-neutral-700 transition-all duration-200 group"
    >
      <div className="flex items-start space-x-3">
        <FileText className="h-4 w-4 text-neutral-400 mt-0.5 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-neutral-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {highlightText(result.section.title, query)}
          </h4>
          
          {result.section.metadata?.description && (
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 line-clamp-2">
              {highlightText(result.section.metadata.description, query)}
            </p>
          )}
          
          {result.section.metadata?.tags && result.section.metadata.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {result.section.metadata.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
                >
                  {highlightText(tag, query)}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.button>
  );
}