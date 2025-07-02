# Contributing to Markdown Documentation Generator

Thank you for your interest in contributing to the Markdown Documentation Generator! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites

- Node.js 16 or higher
- npm or yarn
- Git

### Development Setup

1. **Fork and Clone**
   ```bash
   git clone https://github.com/yourusername/markdown-docs-generator.git
   cd markdown-docs-generator
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Run Tests**
   ```bash
   npm test
   npm run test:watch  # Watch mode
   ```

## 📝 Development Guidelines

### Code Style

We use ESLint and Prettier for code formatting:

```bash
npm run lint        # Check linting
npm run lint:fix    # Fix linting issues
npm run format      # Format code
```

### Commit Messages

We follow the [Conventional Commits](https://conventionalcommits.org/) specification:

```
feat: add new search functionality
fix: resolve mobile navigation issue
docs: update installation guide
style: format code with prettier
refactor: simplify navigation logic
test: add unit tests for generator
chore: update dependencies
```

### Branch Naming

- `feature/description` - New features
- `fix/description` - Bug fixes
- `docs/description` - Documentation updates
- `refactor/description` - Code refactoring

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- generator.test.js
```

### Writing Tests

- Place test files next to the code they test with `.test.js` suffix
- Use descriptive test names
- Follow the AAA pattern (Arrange, Act, Assert)

Example:
```javascript
describe('DocumentationGenerator', () => {
  it('should generate HTML from markdown files', async () => {
    // Arrange
    const generator = new DocumentationGenerator(config);
    
    // Act
    await generator.generate();
    
    // Assert
    expect(fs.existsSync(outputPath)).toBe(true);
  });
});
```

## 📚 Documentation

### Writing Documentation

- Use clear, concise language
- Include code examples
- Add screenshots for UI features
- Update the README.md for new features

### Documentation Structure

```
docs/
├── getting-started/
├── configuration/
├── api-reference/
├── guides/
└── examples/
```

## 🐛 Bug Reports

When reporting bugs, please include:

1. **Description** - Clear description of the issue
2. **Steps to Reproduce** - Minimal steps to reproduce the bug
3. **Expected Behavior** - What you expected to happen
4. **Actual Behavior** - What actually happened
5. **Environment** - OS, Node.js version, package version
6. **Additional Context** - Screenshots, logs, etc.

### Bug Report Template

```markdown
## Bug Description
A clear and concise description of the bug.

## Steps to Reproduce
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

## Expected Behavior
A clear description of what you expected to happen.

## Actual Behavior
A clear description of what actually happened.

## Environment
- OS: [e.g. macOS 12.0]
- Node.js: [e.g. 18.0.0]
- Package Version: [e.g. 1.0.0]

## Additional Context
Add any other context about the problem here.
```

## 💡 Feature Requests

We welcome feature requests! Please:

1. Check existing issues first
2. Provide a clear use case
3. Explain the expected behavior
4. Consider implementation complexity

### Feature Request Template

```markdown
## Feature Description
A clear and concise description of the feature.

## Use Case
Describe the problem this feature would solve.

## Proposed Solution
Describe how you envision this feature working.

## Alternatives Considered
Describe any alternative solutions you've considered.

## Additional Context
Add any other context or screenshots about the feature request.
```

## 🔧 Development Workflow

### 1. Create an Issue
- Describe the feature or bug
- Get feedback from maintainers
- Ensure it aligns with project goals

### 2. Create a Branch
```bash
git checkout -b feature/your-feature-name
```

### 3. Make Changes
- Write code following our guidelines
- Add tests for new functionality
- Update documentation as needed

### 4. Test Your Changes
```bash
npm test
npm run lint
npm run build
```

### 5. Commit Your Changes
```bash
git add .
git commit -m "feat: add your feature description"
```

### 6. Push and Create PR
```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub.

## 📋 Pull Request Guidelines

### Before Submitting

- [ ] Tests pass locally
- [ ] Code follows style guidelines
- [ ] Documentation is updated
- [ ] Commit messages follow convention
- [ ] Branch is up to date with main

### PR Description Template

```markdown
## Description
Brief description of changes.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tests pass
- [ ] New tests added
- [ ] Manual testing completed

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No breaking changes (or documented)
```

## 🏗️ Architecture

### Project Structure

```
src/
├── cli/              # CLI commands and interface
├── generator/        # Core documentation generator
├── components/       # React components for UI
├── hooks/           # React hooks
├── types/           # TypeScript type definitions
├── utils/           # Utility functions
└── templates/       # HTML/CSS templates
```

### Key Components

- **CLI** - Command-line interface using Commander.js
- **Generator** - Core logic for processing markdown files
- **Templates** - HTML templates and assets
- **Components** - React components for the documentation UI

## 🎯 Areas for Contribution

### High Priority
- Performance optimizations
- Mobile responsiveness improvements
- Accessibility enhancements
- Plugin system development

### Medium Priority
- Additional themes
- More markdown extensions
- Internationalization
- SEO improvements

### Low Priority
- Code refactoring
- Documentation improvements
- Example projects
- Community templates

## 🤝 Community

### Communication Channels

- **GitHub Discussions** - General questions and ideas
- **GitHub Issues** - Bug reports and feature requests
- **Discord** - Real-time chat (link in README)
- **Twitter** - Updates and announcements

### Code of Conduct

We follow the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md). Please read it before participating.

## 🏆 Recognition

Contributors will be:
- Listed in the README.md
- Mentioned in release notes
- Invited to the contributors team (for regular contributors)

## 📞 Getting Help

If you need help:

1. Check the documentation
2. Search existing issues
3. Ask in GitHub Discussions
4. Join our Discord community

Thank you for contributing! 🎉