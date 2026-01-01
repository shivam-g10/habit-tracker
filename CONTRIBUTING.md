# Contributing to Habit Tracker

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive feedback
- Respect different viewpoints and experiences

## Development Setup

1. Fork and clone the repository
2. Install dependencies: `pnpm install`
3. Set up environment variables (see `.env.example`)
4. Run the development server: `pnpm dev`

## Coding Standards

### TypeScript

- Use strict TypeScript mode
- Use meaningful variable and function names
- Add type annotations where helpful
- Avoid `any` types (use `unknown` if necessary)

### Code Style

- Follow ESLint rules (run `pnpm lint` before committing)
- Use Prettier for formatting (run `pnpm format`)
- Use 2 spaces for indentation
- Use single quotes for strings
- Add trailing commas

### Commit Messages

We use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add user authentication
fix: resolve payment processing bug
docs: update README with setup instructions
style: format code with Prettier
refactor: reorganize repository structure
test: add unit tests for auth service
chore: update dependencies
```

### File Organization

- Keep files focused and small
- Use clear, descriptive file names
- Group related files in directories
- Export from index files when appropriate

## Testing Requirements

- Write tests for new features
- Ensure all tests pass: `pnpm test`
- Maintain or improve test coverage
- Test edge cases and error conditions

## Pull Request Process

1. **Create a branch** from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```

2. **Make your changes** following coding standards

3. **Run validation**:
   ```bash
   pnpm validate
   ```

4. **Commit your changes** using conventional commits

5. **Push to your fork**:
   ```bash
   git push origin feat/your-feature-name
   ```

6. **Create a Pull Request** with:
   - Clear description of changes
   - Reference to related issues
   - Screenshots (if UI changes)
   - Test results

7. **Address review feedback** promptly

## Review Process

- All PRs require at least one approval
- Code owners will be automatically requested for review
- CI checks must pass before merging
- Maintainers will review and provide feedback

## Testing Requirements

- Unit tests for new functions/classes
- Integration tests for API endpoints
- E2E tests for critical user flows (when applicable)
- All tests must pass before merging

## Documentation

- Update README if adding new features
- Add JSDoc comments for public APIs
- Update relevant documentation files
- Keep examples up to date

## Questions?

Feel free to open an issue for questions or discussions!

