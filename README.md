# Habit Tracking Monorepo

A comprehensive, long-term sustainable monorepo for a habit tracking application with React frontend, NestJS backend, and Tauri mobile app.

## Overview

This monorepo contains:

- **Frontend App** (`apps/frontend`): React + TypeScript web application built with Vite
- **Backend App** (`apps/backend`): NestJS REST API
- **Mobile App** (`apps/mobile`): Tauri desktop/mobile app with React frontend and Rust backend
- **Shared Package** (`packages/shared`): Shared utilities, types, and enums
- **Library Packages** (`packages/lib`): Third-party library wrappers (Supabase, Dodo Payments)

## Prerequisites

- **Node.js**: >= 18.0.0 (see `.nvmrc`)
- **pnpm**: >= 8.0.0
- **Rust**: 1.75.0 (see `.rust-toolchain`)
- **Supabase Account**: For database and authentication
- **Dodo Payments Account**: For payment processing

## Quick Start

1. **Install pnpm** (if not already installed):
   ```bash
   npm install -g pnpm
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   # Edit .env with your credentials
   ```

4. **Run all apps in development mode**:
   ```bash
   pnpm dev
   ```

## Project Structure

```
habit_tracking/
├── apps/
│   ├── frontend/          # React web app
│   ├── backend/           # NestJS API
│   └── mobile/            # Tauri app
├── packages/
│   ├── shared/            # Shared utilities
│   └── lib/               # Third-party wrappers
│       ├── supabase/      # Supabase wrapper
│       └── payments/      # Dodo Payments wrapper
├── scripts/               # Maintenance scripts
└── docs/                  # Documentation
```

## Development Workflow

### Running Apps Individually

```bash
# Frontend
pnpm --filter @habit-tracking/frontend dev

# Backend
pnpm --filter @habit-tracking/backend start:dev

# Mobile
pnpm --filter @habit-tracking/mobile tauri:dev
```

### Building

```bash
# Build all packages and apps
pnpm build

# Build specific app
pnpm --filter @habit-tracking/frontend build
```

### Testing

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage

# Run tests for specific package
pnpm --filter @habit-tracking/shared test
```

### Linting and Formatting

```bash
# Lint all packages
pnpm lint

# Fix linting issues
pnpm lint:fix

# Format code
pnpm format

# Check formatting
pnpm format:check
```

## Environment Setup

### Supabase Configuration

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Get your project URL and anon key
3. Add to `.env`:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   ```

See [docs/SUPABASE_SETUP.md](docs/SUPABASE_SETUP.md) for detailed setup instructions.

### Dodo Payments Configuration

1. Create a Dodo Payments account
2. Get your API keys
3. Add to `.env`:
   ```
   VITE_DODO_PAYMENTS_API_KEY=your_api_key
   DODO_PAYMENTS_SECRET_KEY=your_secret_key
   DODO_PAYMENTS_WEBHOOK_SECRET=your_webhook_secret
   DODO_PAYMENTS_MODE=sandbox
   ```

See [docs/PAYMENTS_SETUP.md](docs/PAYMENTS_SETUP.md) for detailed setup instructions.

## Common Commands

| Command | Description |
|---------|-------------|
| `pnpm dev` | Run all apps in development mode |
| `pnpm build` | Build all packages and apps |
| `pnpm test` | Run all tests |
| `pnpm lint` | Lint all packages |
| `pnpm format` | Format code with Prettier |
| `pnpm validate` | Run all validation checks |
| `pnpm deps:check` | Check for outdated dependencies |
| `pnpm deps:audit` | Security audit |
| `pnpm changeset` | Create a changeset for versioning |
| `pnpm version` | Bump versions using changesets |
| `pnpm release` | Publish packages |

## Adding New Packages

1. Create directory in `packages/` or `apps/`
2. Add `package.json` with workspace protocol dependencies
3. Add `tsconfig.json` extending base config
4. Update `pnpm-workspace.yaml` if needed (usually not required)
5. Run `pnpm install` to link packages

## Versioning

This monorepo uses [Changesets](https://github.com/changesets/changesets) for version management:

- Create a changeset: `pnpm changeset`
- Bump versions: `pnpm version`
- Publish: `pnpm release`

Each package is versioned independently.

## Troubleshooting

### Dependency Issues

```bash
# Clean install
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### TypeScript Errors

```bash
# Rebuild all packages
pnpm build
```

### Rust Build Issues

```bash
# Clean Rust build
cd apps/mobile/src-tauri
cargo clean
cargo build
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on contributing to this project.

## Documentation

- [Architecture](docs/ARCHITECTURE.md) - System architecture overview
- [Contributing](CONTRIBUTING.md) - Contribution guidelines
- [Dependency Policy](docs/DEPENDENCY_POLICY.md) - Dependency management policies
- [Supabase Setup](docs/SUPABASE_SETUP.md) - Supabase configuration guide
- [Payments Setup](docs/PAYMENTS_SETUP.md) - Dodo Payments configuration guide
- [Migration Guide](docs/MIGRATION.md) - Migration instructions

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

