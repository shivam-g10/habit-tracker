# Migration Guide

This document provides migration instructions for major version updates and breaking changes.

## Version Migration

### From 0.x to 1.0

#### Breaking Changes

1. **Package Structure**
   - Packages moved to `packages/` directory
   - Apps moved to `apps/` directory
   - Update imports if using relative paths

2. **Configuration Files**
   - All apps now use centralized `config.ts` files
   - Environment variables consolidated
   - Update environment variable names if changed

3. **Repository Pattern**
   - Third-party libraries now use repository pattern
   - Update code using direct SDK calls to use repositories

#### Migration Steps

1. **Update Dependencies**:
   ```bash
   pnpm install
   ```

2. **Update Imports**:
   - Change relative imports to workspace package imports
   - Example: `import { ... } from '@habit-tracking/shared'`

3. **Update Configuration**:
   - Use centralized config files
   - Update environment variable references

4. **Update Repository Usage**:
   - Replace direct SDK calls with repository methods
   - Update tests to use mock repositories

5. **Run Tests**:
   ```bash
   pnpm test
   ```

6. **Build and Verify**:
   ```bash
   pnpm build
   ```

## Rollback Procedures

If migration causes issues:

1. **Revert Git Changes**:
   ```bash
   git revert <commit-hash>
   ```

2. **Restore Dependencies**:
   ```bash
   git checkout <previous-version> -- pnpm-lock.yaml
   pnpm install
   ```

3. **Restore Database** (if schema changed):
   - Use Supabase backup/restore
   - Or run previous migration

## Breaking Changes Log

### 2026-01-01: Initial Release

- Initial monorepo structure
- Repository pattern implementation
- Configuration file consolidation

## Future Migrations

This section will be updated as breaking changes are introduced.

