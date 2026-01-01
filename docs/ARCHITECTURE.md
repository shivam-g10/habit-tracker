# Architecture Documentation

## Overview

This monorepo follows a modular architecture with clear separation of concerns:

- **Apps**: Application entry points (frontend, backend, mobile)
- **Packages/Shared**: Shared utilities, types, and enums
- **Packages/Lib**: Third-party library wrappers with repository pattern

## Architecture Patterns

### Configuration File Pattern

All apps use a centralized `config.ts` file that:
- Consolidates all environment variables
- Provides type-safe configuration objects
- Validates required environment variables
- Exports a single typed config object

### Enum Usage

All magic values are defined as enums:
- Shared enums in `packages/shared/src/enums/`
- App-specific enums in each app's `src/enums/` directory
- Rust enums in `src-tauri/src/enums/` with serde support

### Repository Pattern

All third-party integrations use the repository pattern:
- **Interfaces**: Define contracts for data access
- **Implementations**: Concrete implementations using third-party SDKs
- **Dependency Injection**: Repositories injected for easy testing
- **Mock Implementations**: Test doubles provided in lib packages

### Dependency Injection

#### NestJS (Backend)
- Repositories registered as providers in modules
- Interfaces used for injection tokens
- Mock repositories injected in tests

#### React (Frontend)
- Repositories accessed via hooks or context
- Mock implementations swapped in tests

#### Rust (Tauri)
- Repositories stored in Tauri state
- Traits define repository interfaces
- Mock implementations for testing

## Package Dependencies

```
apps/frontend
  ├── @habit-tracking/shared
  ├── @habit-tracking/lib-supabase
  └── @habit-tracking/lib-payments

apps/backend
  ├── @habit-tracking/shared
  ├── @habit-tracking/lib-supabase
  └── @habit-tracking/lib-payments

apps/mobile
  ├── @habit-tracking/shared
  ├── @habit-tracking/lib-supabase
  └── @habit-tracking/lib-payments

packages/lib/supabase
  └── @habit-tracking/shared

packages/lib/payments
  └── @habit-tracking/shared
```

## Data Flow

1. **Frontend/Mobile**: Uses lib packages to interact with Supabase/Payments
2. **Lib Packages**:** Provide repository interfaces and implementations
3. **Backend**: Uses lib packages for server-side operations
4. **Shared Package**: Provides common types and utilities

## Technology Decisions

- **pnpm**: Fast, efficient package manager with workspace support
- **Turborepo**: Build caching and task orchestration
- **Changesets**: Version management for monorepos
- **Vitest**: Fast testing for frontend (Vite-native)
- **Jest**: Testing for backend (NestJS standard)
- **TypeScript**: Type safety across all packages
- **Repository Pattern**: Abstraction for data access and testing

