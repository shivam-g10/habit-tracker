# Dependency Policy

## When to Add Dependencies

### External Dependencies

Add external dependencies when:
- The functionality is not easily implementable
- The dependency is well-maintained and widely used
- The dependency provides significant value
- The dependency aligns with project goals

### Internal Packages

Create internal packages when:
- Code is shared across multiple apps
- You need to enforce boundaries
- You want independent versioning
- You need to publish separately

## Dependency Rules

### Allowed Dependencies

- **Apps** can depend on:
  - `packages/shared`
  - `packages/lib/*`
  - External npm packages

- **Packages** can depend on:
  - `packages/shared` (for lib packages)
  - External npm packages
  - **NOT** other apps or other packages (except shared)

### Prohibited

- Apps cannot depend on other apps
- Packages cannot depend on apps
- Circular dependencies are not allowed

## Security Updates

- Security updates are prioritized
- Critical vulnerabilities are patched immediately
- Regular audits: `pnpm deps:audit`
- Automated updates via Renovate/Dependabot

## Breaking Changes

- Major version updates require:
  - Team review
  - Testing
  - Migration plan
  - Documentation updates

## Deprecation Timeline

- Deprecated packages are marked in documentation
- Minimum 2 release cycles before removal
- Migration guides provided
- Clear communication to team

## Adding a New Dependency

1. Check if functionality exists in shared/lib packages
2. Evaluate the dependency (maintenance, size, license)
3. Add to appropriate package.json
4. Update lock file: `pnpm install`
5. Test thoroughly
6. Update documentation if needed

