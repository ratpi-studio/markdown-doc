import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';
import { motion } from 'framer-motion';
import 'highlight.js/styles/github-dark.css';

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="prose-dark-fantasy"
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight, rehypeRaw]}
        components={{
          // Custom heading renderer with mystical styling
          h1: ({ children, ...props }) => (
            <motion.h1 
              className="text-3xl font-gothic text-gold-400 mb-6 pb-4 border-b-2 border-gold-600 relative"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              {...props}
            >
              <div className="absolute -inset-2 bg-gradient-to-r from-gold-600/20 to-mystical-600/20 rounded-lg opacity-50 blur-lg" />
              <span className="relative z-10 bg-gradient-to-r from-gold-400 via-gold-300 to-gold-400 bg-clip-text text-transparent animate-ancient-glow">
                {children}
              </span>
              <div className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
            </motion.h1>
          ),
          h2: ({ children, ...props }) => (
            <motion.h2 
              className="text-2xl font-gothic text-gold-300 mt-8 mb-4 relative"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              {...props}
            >
              <span className="relative z-10">{children}</span>
              <div className="absolute -left-4 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-mystical-500 rounded-full animate-pulse" />
            </motion.h2>
          ),
          h3: ({ children, ...props }) => (
            <motion.h3 
              className="text-xl font-gothic text-gold-200 mt-6 mb-3 relative"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              {...props}
            >
              <span className="relative z-10">{children}</span>
              <div className="absolute -left-3 top-1/2 transform -translate-y-1/2 text-mystical-400 text-xs">✦</div>
            </motion.h3>
          ),
          // Custom code block renderer with dark fantasy styling
          pre: ({ children, ...props }) => (
            <motion.div 
              className="relative group my-6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-gold-600 to-mystical-600 rounded-lg opacity-20 group-hover:opacity-30 transition-opacity duration-300 blur-sm" />
              <pre 
                className="relative bg-shadow-900 border border-gold-700 rounded-lg p-4 overflow-x-auto shadow-deep"
                style={{
                  backgroundImage: `
                    linear-gradient(45deg, transparent 25%, rgba(218, 165, 32, 0.05) 25%, rgba(218, 165, 32, 0.05) 50%, transparent 50%),
                    url('data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%23DAA520" fill-opacity="0.1"%3E%3Ccircle cx="7" cy="7" r="1"/%3E%3Ccircle cx="33" cy="33" r="1"/%3E%3C/g%3E%3C/svg%3E')
                  `
                }}
                {...props}
              >
                {children}
              </pre>
              {/* Mystical corner decorations */}
              <div className="absolute top-2 right-2 text-gold-400 text-xs opacity-50">✦</div>
              <div className="absolute bottom-2 left-2 text-mystical-400 text-xs opacity-50">✧</div>
            </motion.div>
          ),
          // Custom table renderer
          table: ({ children, ...props }) => (
            <motion.div 
              className="overflow-x-auto my-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-gold-600 to-mystical-600 rounded-lg opacity-20 blur-sm" />
                <table 
                  className="relative w-full border-collapse border border-gold-700 rounded-lg overflow-hidden shadow-ancient"
                  style={{
                    background: 'linear-gradient(135deg, rgba(45, 45, 45, 0.8), rgba(26, 26, 26, 0.9))'
                  }}
                  {...props}
                >
                  {children}
                </table>
              </div>
            </motion.div>
          ),
          thead: ({ children, ...props }) => (
            <thead 
              className="bg-gradient-to-r from-gold-800 to-gold-700"
              {...props}
            >
              {children}
            </thead>
          ),
          th: ({ children, ...props }) => (
            <th 
              className="px-6 py-3 text-left text-xs font-gothic font-semibold text-parchment-100 uppercase tracking-wider border-b border-gold-600"
              style={{ textShadow: '1px 1px 2px rgba(0, 0, 0, 0.8)' }}
              {...props}
            >
              {children}
            </th>
          ),
          td: ({ children, ...props }) => (
            <td 
              className="px-6 py-4 text-sm text-parchment-200 border-b border-shadow-700"
              style={{ background: 'rgba(45, 45, 45, 0.3)' }}
              {...props}
            >
              {children}
            </td>
          ),
          // Custom blockquote renderer
          blockquote: ({ children, ...props }) => (
            <motion.blockquote 
              className="border-l-4 border-mystical-500 bg-gradient-to-r from-mystical-900/50 to-shadow-800/50 p-4 my-6 rounded-r-lg shadow-mystical relative"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              style={{
                backgroundImage: `url('data:image/svg+xml,%3Csvg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%236366f1" fill-opacity="0.1"%3E%3Ccircle cx="3" cy="3" r="1"/%3E%3Ccircle cx="17" cy="17" r="1"/%3E%3C/g%3E%3C/svg%3E')`
              }}
              {...props}
            >
              <div className="absolute top-2 left-2 text-mystical-400 text-lg opacity-30">"</div>
              <div className="text-mystical-200 italic font-body relative z-10" style={{ textShadow: '0 0 5px rgba(99, 102, 241, 0.3)' }}>
                {children}
              </div>
              <div className="absolute bottom-2 right-2 text-mystical-400 text-lg opacity-30">"</div>
            </motion.blockquote>
          ),
          // Custom link renderer
          a: ({ children, href, ...props }) => (
            <motion.a
              href={href}
              className="text-mystical-400 underline decoration-mystical-600 underline-offset-2 hover:text-mystical-300 hover:decoration-mystical-400 transition-all duration-300 relative"
              style={{ textShadow: '0 0 5px currentColor' }}
              target={href?.startsWith('http') ? '_blank' : undefined}
              rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
              whileHover={{ scale: 1.05 }}
              {...props}
            >
              {children}
              <span className="absolute -top-1 -right-1 text-xs text-mystical-400 opacity-0 hover:opacity-100 transition-opacity">✦</span>
            </motion.a>
          ),
          // Custom paragraph styling
          p: ({ children, ...props }) => (
            <p 
              className="text-parchment-200 leading-relaxed mb-4 font-body"
              style={{ textShadow: '1px 1px 1px rgba(0, 0, 0, 0.5)' }}
              {...props}
            >
              {children}
            </p>
          ),
          // Custom list styling
          ul: ({ children, ...props }) => (
            <ul className="list-none space-y-2 my-4" {...props}>
              {children}
            </ul>
          ),
          li: ({ children, ...props }) => (
            <li className="flex items-start space-x-2" {...props}>
              <span className="text-gold-400 mt-1 text-sm">✦</span>
              <span className="text-parchment-200">{children}</span>
            </li>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </motion.div>
  );
}