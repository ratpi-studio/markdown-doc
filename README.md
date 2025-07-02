# Markdown Documentation Generator

A modern, beautiful documentation generator that converts markdown files into interactive HTML documentation sites. Built with performance, accessibility, and user experience in mind.

![Documentation Generator](https://img.shields.io/badge/docs-generator-blue?style=for-the-badge)
![Version](https://img.shields.io/npm/v/markdown-docs-generator?style=for-the-badge)
![License](https://img.shields.io/npm/l/markdown-docs-generator?style=for-the-badge)

## 🚀 Quick Start

### Installation

```bash
# Install globally
npm install -g markdown-docs-generator

# Or install locally
npm install --save-dev markdown-docs-generator
```

### Initialize a New Project

```bash
# Create a new documentation project
mdocs init my-docs

# Navigate to the project
cd my-docs

# Start developing
mdocs generate --watch
```

### Generate Documentation

```bash
# Generate from current directory
mdocs generate

# Generate from specific directory
mdocs generate ./docs --output ./dist

# Watch for changes during development
mdocs generate --watch
```

### Serve Locally

```bash
# Serve generated documentation
mdocs serve

# Serve on specific port
mdocs serve --port 8080 --open
```

## 📁 Project Structure

```
my-docs/
├── docs/                    # Your markdown files
│   ├── index.md            # Homepage
│   ├── getting-started/
│   │   └── installation.md
│   ├── api/
│   │   └── overview.md
│   └── guides/
│       └── configuration.md
├── mdocs.config.js         # Configuration file
└── package.json
```

## ⚙️ Configuration

Create a `mdocs.config.js` file in your project root:

```javascript
module.exports = {
  // Basic settings
  title: 'My Documentation',
  description: 'Comprehensive documentation for my project',
  baseUrl: '/',
  
  // Theme customization
  theme: {
    primaryColor: '#3B82F6',
    accentColor: '#10B981',
    darkMode: true,
    logo: './assets/logo.svg'
  },
  
  // Navigation
  navigation: {
    logo: 'My Docs',
    links: [
      { text: 'GitHub', url: 'https://github.com/username/repo' },
      { text: 'NPM', url: 'https://npmjs.com/package/my-package' }
    ]
  },
  
  // Features
  features: {
    search: true,
    tableOfContents: true,
    editOnGitHub: true,
    lastModified: true,
    analytics: 'GA_TRACKING_ID'
  },
  
  // GitHub integration
  gitHub: {
    repo: 'username/repository',
    branch: 'main',
    docsDir: 'docs'
  },
  
  // SEO
  seo: {
    sitemap: true,
    robots: true,
    openGraph: {
      image: './assets/og-image.png',
      twitterCard: 'summary_large_image'
    }
  }
};
```

## 📝 Markdown Features

### Frontmatter Support

Add metadata to your markdown files:

```markdown
---
title: Getting Started
description: Learn how to get started with our platform
tags: [guide, beginner]
author: John Doe
date: 2024-01-15
---

# Getting Started

Your content here...
```

### Code Syntax Highlighting

Supports all major programming languages:

````markdown
```javascript
function hello(name) {
  console.log(`Hello, ${name}!`);
}
```

```python
def hello(name):
    print(f"Hello, {name}!")
```

```bash
npm install my-package
```
````

### Advanced Markdown Features

- ✅ Tables with sorting
- ✅ Task lists
- ✅ Footnotes
- ✅ Math expressions (KaTeX)
- ✅ Mermaid diagrams
- ✅ Custom containers
- ✅ Emoji support

### Custom Components

```markdown
::: tip
This is a helpful tip for users.
:::

::: warning
This is a warning message.
:::

::: danger
This is a danger alert.
:::
```

## 🎨 Theming

### CSS Custom Properties

Customize the appearance using CSS variables:

```css
:root {
  --primary-color: #3B82F6;
  --accent-color: #10B981;
  --background-color: #ffffff;
  --text-color: #1f2937;
  --border-color: #e5e7eb;
}
```

### Custom CSS

Add custom styles in your config:

```javascript
module.exports = {
  theme: {
    customCSS: './custom.css',
    fonts: {
      body: 'Inter, sans-serif',
      heading: 'Inter, sans-serif',
      mono: 'JetBrains Mono, monospace'
    }
  }
};
```

## 🔌 Plugins

Extend functionality with plugins:

```javascript
module.exports = {
  plugins: [
    'search',
    'analytics',
    'sitemap',
    ['custom-plugin', { option: 'value' }]
  ]
};
```

### Available Plugins

- **Search** - Full-text search with indexing
- **Analytics** - Google Analytics, Plausible, etc.
- **Sitemap** - Automatic sitemap generation
- **PWA** - Progressive Web App features
- **Comments** - Disqus, Giscus integration
- **Edit Links** - GitHub edit links

## 📦 Build & Deploy

### Build for Production

```bash
# Build optimized static files
mdocs build

# Build with custom config
mdocs build --config ./custom.config.js
```

### Deploy to Popular Platforms

#### Netlify

```bash
# Build command
mdocs build

# Publish directory
dist
```

#### Vercel

```json
{
  "buildCommand": "mdocs build",
  "outputDirectory": "dist"
}
```

#### GitHub Pages

```yaml
# .github/workflows/docs.yml
name: Deploy Docs
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: mdocs build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## 🛠️ CLI Reference

### Commands

```bash
# Initialize new project
mdocs init [directory] [options]

# Generate documentation
mdocs generate [input] [options]

# Build for production
mdocs build [input] [options]

# Serve locally
mdocs serve [directory] [options]
```

### Options

```bash
# Global options
--config, -c     Configuration file path
--help, -h       Show help
--version, -v    Show version

# Generate options
--output, -o     Output directory
--watch, -w      Watch for changes
--base-url       Base URL for the site

# Serve options
--port, -p       Port to serve on
--open, -o       Open browser automatically
```

## 🎯 Examples

### Basic Documentation Site

```bash
# Initialize
mdocs init my-docs

# Add content
echo "# Welcome" > docs/index.md
echo "# API Reference" > docs/api.md

# Generate
mdocs generate --watch
```

### Multi-language Documentation

```javascript
// mdocs.config.js
module.exports = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr', 'es'],
    localeConfigs: {
      en: { label: 'English' },
      fr: { label: 'Français' },
      es: { label: 'Español' }
    }
  }
};
```

### API Documentation

```markdown
---
title: User API
description: User management endpoints
---

# User API

## GET /api/users

Retrieve a list of users.

### Parameters

| Name | Type | Description |
|------|------|-------------|
| limit | number | Number of users to return |
| offset | number | Number of users to skip |

### Response

```json
{
  "users": [
    {
      "id": "123",
      "name": "John Doe",
      "email": "john@example.com"
    }
  ],
  "total": 100
}
```
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Setup

```bash
# Clone the repository
git clone https://github.com/username/markdown-docs-generator.git

# Install dependencies
npm install

# Run in development mode
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

## 📄 License

MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Markdown-it](https://github.com/markdown-it/markdown-it) - Markdown parser
- [Prism.js](https://prismjs.com/) - Syntax highlighting
- [Fuse.js](https://fusejs.io/) - Fuzzy search
- [Tailwind CSS](https://tailwindcss.com/) - Styling framework

## 📞 Support

- 📖 [Documentation](https://docs.example.com)
- 🐛 [Issue Tracker](https://github.com/username/markdown-docs-generator/issues)
- 💬 [Discussions](https://github.com/username/markdown-docs-generator/discussions)
- 📧 [Email Support](mailto:support@example.com)

---

<div align="center">
  <p>Made with ❤️ by the Documentation Team</p>
  <p>
    <a href="https://github.com/username/markdown-docs-generator">GitHub</a> •
    <a href="https://npmjs.com/package/markdown-docs-generator">NPM</a> •
    <a href="https://docs.example.com">Documentation</a>
  </p>
</div>