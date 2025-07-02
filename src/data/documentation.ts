import { DocSection } from '../types';

export const documentationData: DocSection[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    path: '/getting-started',
    metadata: {
      description: 'Learn how to get started with our documentation platform',
      tags: ['introduction', 'setup'],
      lastModified: '2024-01-15',
      author: 'Documentation Team'
    },
    children: [
      {
        id: 'installation',
        title: 'Installation',
        path: '/getting-started/installation',
        content: `# Installation Guide

Welcome to our comprehensive installation guide. This documentation will walk you through the process of setting up the application on your system.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager
- **Git** for version control

## Quick Start

\`\`\`bash
# Clone the repository
git clone https://github.com/your-org/project.git

# Navigate to the project directory
cd project

# Install dependencies
npm install

# Start the development server
npm run dev
\`\`\`

## Environment Setup

Create a \`.env\` file in your root directory:

\`\`\`env
NODE_ENV=development
API_URL=http://localhost:3000
DATABASE_URL=your-database-url
\`\`\`

> **Note**: Make sure to replace the placeholder values with your actual configuration.

## Verification

After installation, verify everything is working by running:

\`\`\`bash
npm run test
\`\`\`

You should see all tests passing. If you encounter any issues, check our [troubleshooting guide](/troubleshooting).`,
        metadata: {
          description: 'Step-by-step installation instructions',
          tags: ['installation', 'setup', 'requirements'],
          lastModified: '2024-01-15'
        }
      },
      {
        id: 'configuration',
        title: 'Configuration',
        path: '/getting-started/configuration',
        content: `# Configuration

Learn how to configure the application for your specific needs.

## Basic Configuration

The application uses a hierarchical configuration system:

1. **Default values** - Built into the application
2. **Environment variables** - Override defaults
3. **Configuration files** - Override environment variables
4. **Command line arguments** - Override everything

## Configuration Files

### \`config.json\`

\`\`\`json
{
  "app": {
    "name": "Documentation App",
    "version": "1.0.0",
    "port": 3000
  },
  "database": {
    "host": "localhost",
    "port": 5432,
    "name": "docs_db"
  },
  "features": {
    "search": true,
    "darkMode": true,
    "analytics": false
  }
}
\`\`\`

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| \`PORT\` | Server port | 3000 |
| \`NODE_ENV\` | Environment | development |
| \`DATABASE_URL\` | Database connection | - |

## Advanced Configuration

For advanced users, you can customize:

- **Theming**: Modify CSS variables
- **Plugins**: Enable/disable features
- **API endpoints**: Configure external services
- **Caching**: Set cache strategies`,
        metadata: {
          description: 'Configuration options and settings',
          tags: ['configuration', 'setup', 'customization'],
          lastModified: '2024-01-14'
        }
      }
    ]
  },
  {
    id: 'package-usage',
    title: 'Package Usage',
    path: '/package-usage',
    metadata: {
      description: 'Complete guide on how to use the markdown-docs-generator package',
      tags: ['package', 'usage', 'cli', 'api'],
      lastModified: '2024-01-16'
    },
    children: [
      {
        id: 'installation-package',
        title: 'Installation',
        path: '/package-usage/installation',
        content: `# Installing markdown-docs-generator

Learn how to install and set up the markdown-docs-generator package in your project.

## Global Installation

Install the package globally to use the CLI commands from anywhere:

\`\`\`bash
npm install -g markdown-docs-generator
\`\`\`

After global installation, you can use the \`mdocs\` command:

\`\`\`bash
mdocs --version
\`\`\`

## Local Installation

For project-specific usage, install as a development dependency:

\`\`\`bash
# Using npm
npm install --save-dev markdown-docs-generator

# Using yarn
yarn add --dev markdown-docs-generator

# Using pnpm
pnpm add -D markdown-docs-generator
\`\`\`

## Package Scripts

Add these scripts to your \`package.json\`:

\`\`\`json
{
  "scripts": {
    "docs:dev": "mdocs generate --watch",
    "docs:build": "mdocs build",
    "docs:serve": "mdocs serve",
    "docs:init": "mdocs init"
  }
}
\`\`\`

## Verification

Verify the installation by checking the version:

\`\`\`bash
# Global installation
mdocs --version

# Local installation
npx mdocs --version
\`\`\`

## System Requirements

- **Node.js**: Version 16.0.0 or higher
- **npm**: Version 7.0.0 or higher (or equivalent yarn/pnpm)
- **Operating System**: Windows, macOS, or Linux

## Troubleshooting

### Permission Issues (macOS/Linux)

If you encounter permission errors during global installation:

\`\`\`bash
sudo npm install -g markdown-docs-generator
\`\`\`

### Windows PowerShell Execution Policy

If you can't run the CLI on Windows:

\`\`\`powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
\`\`\``,
        metadata: {
          description: 'How to install the markdown-docs-generator package',
          tags: ['installation', 'npm', 'cli'],
          lastModified: '2024-01-16'
        }
      },
      {
        id: 'cli-commands',
        title: 'CLI Commands',
        path: '/package-usage/cli-commands',
        content: `# CLI Commands Reference

Complete reference for all available CLI commands in markdown-docs-generator.

## Overview

The \`mdocs\` CLI provides several commands to manage your documentation:

- \`init\` - Initialize a new documentation project
- \`generate\` - Generate HTML from markdown files
- \`build\` - Build production-ready documentation
- \`serve\` - Serve documentation locally

## mdocs init

Initialize a new documentation project with default structure and configuration.

### Syntax

\`\`\`bash
mdocs init [directory] [options]
\`\`\`

### Parameters

- \`directory\` - Target directory (default: current directory)

### Options

- \`-t, --template <template>\` - Template to use (default, minimal, advanced)

### Examples

\`\`\`bash
# Initialize in current directory
mdocs init

# Initialize in specific directory
mdocs init my-docs

# Use minimal template
mdocs init --template minimal
\`\`\`

### Generated Structure

\`\`\`
my-docs/
├── docs/
│   ├── index.md
│   ├── getting-started/
│   │   └── installation.md
│   ├── api/
│   │   └── overview.md
│   └── guides/
│       └── configuration.md
├── mdocs.config.js
└── package.json
\`\`\`

## mdocs generate

Generate HTML documentation from markdown files with live reload support.

### Syntax

\`\`\`bash
mdocs generate [input] [options]
\`\`\`

### Parameters

- \`input\` - Input directory containing markdown files (default: \`./docs\`)

### Options

- \`-o, --output <directory>\` - Output directory (default: \`./docs-output\`)
- \`-c, --config <file>\` - Configuration file (default: \`./mdocs.config.js\`)
- \`-w, --watch\` - Watch for file changes and regenerate
- \`--base-url <url>\` - Base URL for the site (default: \`/\`)

### Examples

\`\`\`bash
# Generate from default docs directory
mdocs generate

# Generate with custom input/output
mdocs generate ./documentation --output ./website

# Watch for changes during development
mdocs generate --watch

# Use custom configuration
mdocs generate --config ./custom.config.js
\`\`\`

## mdocs build

Build production-ready documentation with optimizations.

### Syntax

\`\`\`bash
mdocs build [input] [options]
\`\`\`

### Parameters

- \`input\` - Input directory containing markdown files (default: \`./docs\`)

### Options

- \`-o, --output <directory>\` - Output directory (default: \`./dist\`)
- \`-c, --config <file>\` - Configuration file (default: \`./mdocs.config.js\`)
- \`--base-url <url>\` - Base URL for the site (default: \`/\`)

### Examples

\`\`\`bash
# Build for production
mdocs build

# Build with custom output directory
mdocs build --output ./public

# Build for deployment with base URL
mdocs build --base-url /my-docs/
\`\`\`

### Production Optimizations

The build command includes:

- Minified CSS and JavaScript
- Optimized images
- Compressed assets
- SEO meta tags
- Search index generation

## mdocs serve

Serve documentation locally for preview and development.

### Syntax

\`\`\`bash
mdocs serve [directory] [options]
\`\`\`

### Parameters

- \`directory\` - Directory to serve (default: \`./docs-output\`)

### Options

- \`-p, --port <port>\` - Port to serve on (default: \`3000\`)
- \`-o, --open\` - Open browser automatically

### Examples

\`\`\`bash
# Serve on default port
mdocs serve

# Serve on custom port
mdocs serve --port 8080

# Serve and open browser
mdocs serve --open

# Serve specific directory
mdocs serve ./dist --port 4000 --open
\`\`\`

## Global Options

These options are available for all commands:

- \`--help, -h\` - Show help information
- \`--version, -v\` - Show version number
- \`--verbose\` - Enable verbose logging
- \`--silent\` - Suppress all output except errors

## Exit Codes

- \`0\` - Success
- \`1\` - General error
- \`2\` - Invalid arguments
- \`3\` - File system error`,
        metadata: {
          description: 'Complete CLI commands reference with examples',
          tags: ['cli', 'commands', 'reference'],
          lastModified: '2024-01-16'
        }
      },
      {
        id: 'configuration-file',
        title: 'Configuration File',
        path: '/package-usage/configuration-file',
        content: `# Configuration File (mdocs.config.js)

Learn how to configure markdown-docs-generator using the configuration file.

## Basic Configuration

Create a \`mdocs.config.js\` file in your project root:

\`\`\`javascript
module.exports = {
  title: 'My Documentation',
  description: 'Comprehensive documentation for my project',
  baseUrl: '/',
  
  // Input and output directories
  inputDir: './docs',
  outputDir: './dist',
  
  // Theme configuration
  theme: {
    primaryColor: '#3B82F6',
    accentColor: '#10B981',
    darkMode: true,
    logo: './assets/logo.svg'
  }
};
\`\`\`

## Complete Configuration Options

\`\`\`javascript
module.exports = {
  // Basic settings
  title: 'My Documentation',
  description: 'Comprehensive documentation for my project',
  baseUrl: '/',
  inputDir: './docs',
  outputDir: './dist',
  
  // Theme customization
  theme: {
    primaryColor: '#3B82F6',
    accentColor: '#10B981',
    darkMode: true,
    logo: './assets/logo.svg',
    favicon: './assets/favicon.ico',
    customCSS: './custom.css',
    fonts: {
      body: 'Inter, sans-serif',
      heading: 'Inter, sans-serif',
      mono: 'JetBrains Mono, monospace'
    }
  },
  
  // Navigation configuration
  navigation: {
    logo: 'My Docs',
    links: [
      { text: 'GitHub', url: 'https://github.com/username/repo' },
      { text: 'NPM', url: 'https://npmjs.com/package/my-package' }
    ]
  },
  
  // Feature toggles
  features: {
    search: true,
    tableOfContents: true,
    editOnGitHub: true,
    lastModified: true,
    analytics: 'GA_TRACKING_ID',
    comments: false
  },
  
  // GitHub integration
  gitHub: {
    repo: 'username/repository',
    branch: 'main',
    docsDir: 'docs'
  },
  
  // SEO configuration
  seo: {
    sitemap: true,
    robots: true,
    openGraph: {
      image: './assets/og-image.png',
      twitterCard: 'summary_large_image'
    }
  },
  
  // Markdown processing
  markdown: {
    plugins: ['markdown-it-anchor', 'markdown-it-toc'],
    highlight: {
      theme: 'github-dark',
      languages: ['javascript', 'typescript', 'bash', 'json']
    }
  },
  
  // Build options
  build: {
    minify: true,
    sourceMaps: false,
    publicPath: '/'
  }
};
\`\`\`

## Theme Configuration

### Colors

\`\`\`javascript
theme: {
  primaryColor: '#3B82F6',    // Main brand color
  accentColor: '#10B981',     // Secondary accent color
  backgroundColor: '#ffffff', // Page background
  textColor: '#1f2937',      // Main text color
  borderColor: '#e5e7eb'     // Border color
}
\`\`\`

### Typography

\`\`\`javascript
theme: {
  fonts: {
    body: 'Inter, -apple-system, sans-serif',
    heading: 'Inter, -apple-system, sans-serif',
    mono: 'JetBrains Mono, Consolas, monospace'
  },
  fontSize: {
    base: '16px',
    scale: 1.2
  }
}
\`\`\`

### Custom CSS

\`\`\`javascript
theme: {
  customCSS: './styles/custom.css',
  // or inline styles
  customCSS: \`
    :root {
      --custom-color: #ff6b6b;
    }
    .custom-class {
      color: var(--custom-color);
    }
  \`
}
\`\`\`

## Navigation Configuration

### Basic Navigation

\`\`\`javascript
navigation: {
  logo: 'My Documentation',
  links: [
    { text: 'Home', url: '/' },
    { text: 'GitHub', url: 'https://github.com/user/repo' },
    { text: 'NPM', url: 'https://npmjs.com/package/name' }
  ]
}
\`\`\`

### Advanced Navigation

\`\`\`javascript
navigation: {
  logo: {
    text: 'My Docs',
    image: './assets/logo.svg',
    url: '/'
  },
  links: [
    {
      text: 'External',
      items: [
        { text: 'GitHub', url: 'https://github.com/user/repo' },
        { text: 'NPM', url: 'https://npmjs.com/package/name' }
      ]
    }
  ],
  social: [
    { platform: 'github', url: 'https://github.com/user' },
    { platform: 'twitter', url: 'https://twitter.com/user' }
  ]
}
\`\`\`

## Feature Configuration

### Search

\`\`\`javascript
features: {
  search: {
    enabled: true,
    placeholder: 'Search documentation...',
    maxResults: 10,
    fuzzy: true
  }
}
\`\`\`

### Table of Contents

\`\`\`javascript
features: {
  tableOfContents: {
    enabled: true,
    levels: [2, 3, 4],
    position: 'right'
  }
}
\`\`\`

### Analytics

\`\`\`javascript
features: {
  analytics: {
    google: 'GA_TRACKING_ID',
    plausible: 'domain.com'
  }
}
\`\`\`

## Environment-Specific Configuration

\`\`\`javascript
const isDev = process.env.NODE_ENV === 'development';

module.exports = {
  title: 'My Documentation',
  baseUrl: isDev ? '/' : '/my-docs/',
  
  features: {
    analytics: isDev ? false : 'GA_TRACKING_ID'
  },
  
  build: {
    minify: !isDev,
    sourceMaps: isDev
  }
};
\`\`\`

## Configuration Validation

The configuration is automatically validated. Common errors:

- Invalid color formats
- Missing required fields
- Invalid file paths
- Malformed URLs

## TypeScript Support

For TypeScript projects, create \`mdocs.config.ts\`:

\`\`\`typescript
import { defineConfig } from 'markdown-docs-generator';

export default defineConfig({
  title: 'My Documentation',
  description: 'TypeScript documentation',
  theme: {
    primaryColor: '#3B82F6'
  }
});
\`\`\``,
        metadata: {
          description: 'Complete configuration file reference',
          tags: ['configuration', 'setup', 'customization'],
          lastModified: '2024-01-16'
        }
      },
      {
        id: 'markdown-features',
        title: 'Markdown Features',
        path: '/package-usage/markdown-features',
        content: `# Markdown Features

Discover all the markdown features supported by markdown-docs-generator.

## Standard Markdown

All standard markdown syntax is supported:

### Headings

\`\`\`markdown
# Heading 1
## Heading 2
### Heading 3
#### Heading 4
##### Heading 5
###### Heading 6
\`\`\`

### Text Formatting

\`\`\`markdown
**Bold text**
*Italic text*
~~Strikethrough~~
\`Inline code\`
\`\`\`

### Lists

\`\`\`markdown
- Unordered list item 1
- Unordered list item 2
  - Nested item
  - Another nested item

1. Ordered list item 1
2. Ordered list item 2
   1. Nested ordered item
   2. Another nested item
\`\`\`

### Links and Images

\`\`\`markdown
[Link text](https://example.com)
[Link with title](https://example.com "Title")

![Alt text](image.jpg)
![Image with title](image.jpg "Image title")
\`\`\`

## Extended Markdown (GFM)

GitHub Flavored Markdown features are supported:

### Tables

\`\`\`markdown
| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Row 1    | Data     | More     |
| Row 2    | Data     | More     |
\`\`\`

### Task Lists

\`\`\`markdown
- [x] Completed task
- [ ] Incomplete task
- [x] Another completed task
\`\`\`

### Strikethrough

\`\`\`markdown
~~This text is crossed out~~
\`\`\`

### Autolinks

\`\`\`markdown
https://example.com
user@example.com
\`\`\`

## Code Syntax Highlighting

Syntax highlighting is powered by Prism.js:

### Supported Languages

\`\`\`javascript
// JavaScript
function hello(name) {
  console.log(\`Hello, \${name}!\`);
}
\`\`\`

\`\`\`typescript
// TypeScript
interface User {
  name: string;
  age: number;
}

const user: User = {
  name: "John",
  age: 30
};
\`\`\`

\`\`\`python
# Python
def hello(name):
    print(f"Hello, {name}!")

hello("World")
\`\`\`

\`\`\`bash
# Bash
#!/bin/bash
echo "Hello, World!"
npm install
\`\`\`

\`\`\`json
{
  "name": "example",
  "version": "1.0.0",
  "dependencies": {
    "react": "^18.0.0"
  }
}
\`\`\`

\`\`\`css
/* CSS */
.container {
  display: flex;
  justify-content: center;
  align-items: center;
}
\`\`\`

\`\`\`html
<!-- HTML -->
<!DOCTYPE html>
<html>
<head>
  <title>Example</title>
</head>
<body>
  <h1>Hello, World!</h1>
</body>
</html>
\`\`\`

### Line Highlighting

\`\`\`javascript {2,4-6}
function example() {
  const highlighted = true; // This line is highlighted
  const normal = false;
  const start = true;       // These lines
  const middle = true;      // are highlighted
  const end = true;         // as a range
}
\`\`\`

### Line Numbers

\`\`\`javascript showLineNumbers
function withLineNumbers() {
  console.log("Line numbers are shown");
  return true;
}
\`\`\`

## Frontmatter

Add metadata to your markdown files using YAML frontmatter:

\`\`\`markdown
---
title: Page Title
description: Page description for SEO
tags: [guide, tutorial, advanced]
author: John Doe
date: 2024-01-15
draft: false
---

# Your content starts here
\`\`\`

### Supported Frontmatter Fields

- \`title\` - Page title (overrides H1)
- \`description\` - Page description for SEO
- \`tags\` - Array of tags for categorization
- \`author\` - Content author
- \`date\` - Publication date
- \`lastModified\` - Last modification date
- \`draft\` - Hide from production builds
- \`order\` - Custom ordering in navigation
- \`sidebar\` - Custom sidebar configuration

## Custom Containers

Create special content blocks:

### Info Boxes

\`\`\`markdown
::: info
This is an info box with useful information.
:::

::: warning
This is a warning box for important notices.
:::

::: danger
This is a danger box for critical information.
:::

::: tip
This is a tip box for helpful suggestions.
:::
\`\`\`

### Custom Containers

\`\`\`markdown
::: custom-class "Custom Title"
Content with custom styling and title.
:::
\`\`\`

## Math Expressions

Mathematical expressions using KaTeX:

### Inline Math

\`\`\`markdown
The formula \$E = mc^2\$ is famous.
\`\`\`

### Block Math

\`\`\`markdown
\$\$
\\frac{1}{n} \\sum_{i=1}^{n} x_i = \\bar{x}
\$\$
\`\`\`

## Diagrams

### Mermaid Diagrams

\`\`\`mermaid
graph TD
    A[Start] --> B{Decision}
    B -->|Yes| C[Action 1]
    B -->|No| D[Action 2]
    C --> E[End]
    D --> E
\`\`\`

### Flowcharts

\`\`\`mermaid
flowchart LR
    A[Input] --> B[Process]
    B --> C[Output]
\`\`\`

### Sequence Diagrams

\`\`\`mermaid
sequenceDiagram
    participant A as Alice
    participant B as Bob
    A->>B: Hello Bob!
    B-->>A: Hello Alice!
\`\`\`

## Footnotes

Add footnotes to your content:

\`\`\`markdown
This is a sentence with a footnote[^1].

[^1]: This is the footnote content.
\`\`\`

## Abbreviations

Define abbreviations:

\`\`\`markdown
*[HTML]: HyperText Markup Language
*[CSS]: Cascading Style Sheets

HTML and CSS are web technologies.
\`\`\`

## Emoji Support

Use emoji shortcodes:

\`\`\`markdown
:smile: :heart: :rocket: :tada:
\`\`\`

## Table of Contents

Auto-generate table of contents:

\`\`\`markdown
[[toc]]
\`\`\`

Or with custom options:

\`\`\`markdown
[[toc levels=2,3]]
\`\`\``,
        metadata: {
          description: 'Complete guide to markdown features and syntax',
          tags: ['markdown', 'syntax', 'features'],
          lastModified: '2024-01-16'
        }
      },
      {
        id: 'deployment',
        title: 'Deployment',
        path: '/package-usage/deployment',
        content: `# Deployment Guide

Learn how to deploy your documentation to various hosting platforms.

## Build for Production

First, build your documentation for production:

\`\`\`bash
mdocs build
\`\`\`

This creates optimized files in the \`dist\` directory (or your configured output directory).

## Static Hosting Platforms

### Netlify

#### Method 1: Drag and Drop

1. Build your documentation: \`mdocs build\`
2. Go to [Netlify](https://netlify.com)
3. Drag the \`dist\` folder to the deploy area

#### Method 2: Git Integration

1. Connect your repository to Netlify
2. Set build command: \`mdocs build\`
3. Set publish directory: \`dist\`

#### netlify.toml Configuration

\`\`\`toml
[build]
  command = "mdocs build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
\`\`\`

### Vercel

#### Method 1: Vercel CLI

\`\`\`bash
npm install -g vercel
mdocs build
vercel --prod
\`\`\`

#### Method 2: Git Integration

1. Connect repository to Vercel
2. Set build command: \`mdocs build\`
3. Set output directory: \`dist\`

#### vercel.json Configuration

\`\`\`json
{
  "buildCommand": "mdocs build",
  "outputDirectory": "dist",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
\`\`\`

### GitHub Pages

#### Using GitHub Actions

Create \`.github/workflows/docs.yml\`:

\`\`\`yaml
name: Deploy Documentation

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout
        uses: actions/checkout@v3
        
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: 18
          cache: 'npm'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build documentation
        run: mdocs build --base-url /repository-name/
        
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: \${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
\`\`\`

#### Manual Deployment

\`\`\`bash
# Build with correct base URL
mdocs build --base-url /repository-name/

# Deploy to gh-pages branch
npm install -g gh-pages
gh-pages -d dist
\`\`\`

### Firebase Hosting

\`\`\`bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in your project
firebase init hosting

# Build documentation
mdocs build

# Deploy
firebase deploy
\`\`\`

#### firebase.json Configuration

\`\`\`json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
\`\`\`

### AWS S3 + CloudFront

\`\`\`bash
# Install AWS CLI
pip install awscli

# Configure AWS credentials
aws configure

# Build documentation
mdocs build

# Sync to S3 bucket
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
\`\`\`

## Server Hosting

### Node.js Server

Create a simple Express server:

\`\`\`javascript
// server.js
const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// Serve static files
app.use(express.static(path.join(__dirname, 'dist')));

// Handle SPA routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(port, () => {
  console.log(\`Server running on port \${port}\`);
});
\`\`\`

### Docker

Create a \`Dockerfile\`:

\`\`\`dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Build documentation
RUN npm run build

# Install serve
RUN npm install -g serve

# Expose port
EXPOSE 3000

# Start server
CMD ["serve", "-s", "dist", "-l", "3000"]
\`\`\`

Build and run:

\`\`\`bash
docker build -t my-docs .
docker run -p 3000:3000 my-docs
\`\`\`

### Nginx

Nginx configuration:

\`\`\`nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/docs;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \\.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
\`\`\`

## Environment-Specific Builds

### Development

\`\`\`bash
mdocs build --base-url /
\`\`\`

### Staging

\`\`\`bash
mdocs build --base-url /staging/
\`\`\`

### Production

\`\`\`bash
mdocs build --base-url /docs/
\`\`\`

## Custom Domain

### DNS Configuration

For custom domains, configure DNS:

- **A Record**: Point to hosting provider's IP
- **CNAME**: Point to hosting provider's domain

### SSL Certificate

Most hosting providers offer free SSL certificates:

- **Netlify**: Automatic SSL with Let's Encrypt
- **Vercel**: Automatic SSL
- **GitHub Pages**: Automatic SSL for custom domains
- **Firebase**: Free SSL certificates

## Performance Optimization

### Build Optimizations

\`\`\`javascript
// mdocs.config.js
module.exports = {
  build: {
    minify: true,
    sourceMaps: false,
    optimization: {
      images: true,
      css: true,
      js: true
    }
  }
};
\`\`\`

### CDN Configuration

Use CDN for better performance:

\`\`\`javascript
// mdocs.config.js
module.exports = {
  build: {
    cdn: {
      enabled: true,
      url: 'https://cdn.example.com'
    }
  }
};
\`\`\`

## Monitoring and Analytics

### Google Analytics

\`\`\`javascript
// mdocs.config.js
module.exports = {
  features: {
    analytics: {
      google: 'GA_TRACKING_ID'
    }
  }
};
\`\`\`

### Plausible Analytics

\`\`\`javascript
// mdocs.config.js
module.exports = {
  features: {
    analytics: {
      plausible: 'your-domain.com'
    }
  }
};
\`\`\`

## Troubleshooting

### Common Issues

1. **404 errors on refresh**: Configure server for SPA routing
2. **Assets not loading**: Check base URL configuration
3. **Build failures**: Verify Node.js version and dependencies
4. **Slow loading**: Enable compression and caching

### Debug Mode

\`\`\`bash
mdocs build --verbose
\`\`\``,
        metadata: {
          description: 'Complete deployment guide for various hosting platforms',
          tags: ['deployment', 'hosting', 'production'],
          lastModified: '2024-01-16'
        }
      }
    ]
  },
  {
    id: 'guides',
    title: 'Guides',
    path: '/guides',
    metadata: {
      description: 'Step-by-step guides and tutorials',
      tags: ['guides', 'tutorials', 'how-to'],
      lastModified: '2024-01-15'
    },
    children: [
      {
        id: 'best-practices',
        title: 'Best Practices',
        path: '/guides/best-practices',
        content: `# Best Practices

Follow these best practices to get the most out of our platform.

## Code Organization

### File Structure

Organize your files in a logical hierarchy:

\`\`\`
src/
├── components/
│   ├── common/
│   ├── forms/
│   └── layout/
├── hooks/
├── utils/
├── types/
└── pages/
\`\`\`

### Naming Conventions

- **Components**: Use PascalCase (\`UserProfile.tsx\`)
- **Hooks**: Use camelCase with "use" prefix (\`useUserData.ts\`)
- **Utilities**: Use camelCase (\`formatDate.ts\`)
- **Constants**: Use UPPER_SNAKE_CASE (\`API_ENDPOINTS.ts\`)

## Performance Optimization

### 1. Code Splitting

Use dynamic imports for route-based code splitting:

\`\`\`typescript
const LazyComponent = React.lazy(() => import('./HeavyComponent'));
\`\`\`

### 2. Memoization

Use React.memo for expensive components:

\`\`\`typescript
const ExpensiveComponent = React.memo(({ data }) => {
  // Component logic here
});
\`\`\`

### 3. Image Optimization

- Use appropriate image formats (WebP, AVIF)
- Implement lazy loading
- Provide multiple image sizes

## Security

### Input Validation

Always validate user input:

\`\`\`typescript
import { z } from 'zod';

const userSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});
\`\`\`

### API Security

- Use HTTPS in production
- Implement rate limiting
- Validate all input data
- Use proper authentication

## Error Handling

### Global Error Boundary

\`\`\`typescript
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }

    return this.props.children;
  }
}
\`\`\`

## Testing

### Unit Testing

Write tests for utility functions:

\`\`\`typescript
import { formatDate } from '../utils/date';

describe('formatDate', () => {
  it('should format date correctly', () => {
    const date = new Date('2024-01-15');
    expect(formatDate(date)).toBe('January 15, 2024');
  });
});
\`\`\`

### Integration Testing

Test component interactions:

\`\`\`typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { UserForm } from '../components/UserForm';

test('submits form with correct data', () => {
  render(<UserForm onSubmit={mockSubmit} />);
  
  fireEvent.change(screen.getByLabelText(/email/i), {
    target: { value: 'test@example.com' }
  });
  
  fireEvent.click(screen.getByRole('button', { name: /submit/i }));
  
  expect(mockSubmit).toHaveBeenCalledWith({
    email: 'test@example.com'
  });
});
\`\`\``,
        metadata: {
          description: 'Development best practices and guidelines',
          tags: ['best-practices', 'code-quality', 'performance'],
          lastModified: '2024-01-15'
        }
      }
    ]
  }
];