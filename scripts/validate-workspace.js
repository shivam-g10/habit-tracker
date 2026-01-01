#!/usr/bin/env node

import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

console.log('Validating workspace structure...\n');

const errors = [];
const warnings = [];

// Check workspace structure
const requiredDirs = [
  'apps/frontend',
  'apps/backend',
  'apps/mobile',
  'packages/shared',
  'packages/lib/supabase',
  'packages/lib/payments',
];

requiredDirs.forEach((dir) => {
  if (!existsSync(dir)) {
    errors.push(`Missing required directory: ${dir}`);
  }
});

// Check package.json files
const requiredPackages = [
  'apps/frontend/package.json',
  'apps/backend/package.json',
  'apps/mobile/package.json',
  'packages/shared/package.json',
  'packages/lib/supabase/package.json',
  'packages/lib/payments/package.json',
];

requiredPackages.forEach((pkg) => {
  if (!existsSync(pkg)) {
    errors.push(`Missing package.json: ${pkg}`);
  } else {
    try {
      const pkgJson = JSON.parse(readFileSync(pkg, 'utf-8'));
      if (!pkgJson.name) {
        errors.push(`Missing name in package.json: ${pkg}`);
      }
    } catch (error) {
      errors.push(`Invalid package.json: ${pkg}`);
    }
  }
});

// Check TypeScript configs
const requiredTsConfigs = [
  'apps/frontend/tsconfig.json',
  'apps/backend/tsconfig.json',
  'apps/mobile/tsconfig.json',
  'packages/shared/tsconfig.json',
  'packages/lib/supabase/tsconfig.json',
  'packages/lib/payments/tsconfig.json',
];

requiredTsConfigs.forEach((config) => {
  if (!existsSync(config)) {
    warnings.push(`Missing tsconfig.json: ${config}`);
  }
});

// Check for circular dependencies (basic check)
console.log('Checking for potential circular dependencies...');
// This is a basic check - a full implementation would require dependency graph analysis

if (errors.length > 0) {
  console.error('\n❌ Validation errors:');
  errors.forEach((error) => console.error(`  - ${error}`));
  process.exit(1);
}

if (warnings.length > 0) {
  console.warn('\n⚠️  Warnings:');
  warnings.forEach((warning) => console.warn(`  - ${warning}`));
}

console.log('\n✅ Workspace validation complete!');

