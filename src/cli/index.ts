#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { generateDocs } from './commands/generate';
import { serveDocs } from './commands/serve';
import { initProject } from './commands/init';
import { buildDocs } from './commands/build';

const program = new Command();

program
  .name('markdown-docs-generator')
  .description('A modern documentation generator for markdown files')
  .version('1.0.0');

program
  .command('init [directory]')
  .description('Initialize a new documentation project')
  .option('-t, --template <template>', 'Template to use (default, minimal, advanced)', 'default')
  .action(initProject);

program
  .command('generate [input]')
  .description('Generate HTML documentation from markdown files')
  .option('-o, --output <directory>', 'Output directory', './docs')
  .option('-c, --config <file>', 'Configuration file', './mdocs.config.js')
  .option('-w, --watch', 'Watch for file changes')
  .option('--base-url <url>', 'Base URL for the site', '/')
  .action(generateDocs);

program
  .command('build [input]')
  .description('Build production-ready documentation')
  .option('-o, --output <directory>', 'Output directory', './dist')
  .option('-c, --config <file>', 'Configuration file', './mdocs.config.js')
  .option('--base-url <url>', 'Base URL for the site', '/')
  .action(buildDocs);

program
  .command('serve [directory]')
  .description('Serve documentation locally')
  .option('-p, --port <port>', 'Port to serve on', '3000')
  .option('-o, --open', 'Open browser automatically')
  .action(serveDocs);

program.parse();