#!/usr/bin/env node

import { execSync } from 'child_process';
import { readFileSync } from 'fs';

console.log('Checking dependencies...\n');

try {
  // Check npm dependencies
  console.log('Checking npm dependencies...');
  execSync('pnpm outdated', { stdio: 'inherit' });
} catch (error) {
  console.log('Some dependencies are outdated');
}

try {
  // Security audit
  console.log('\nRunning security audit...');
  execSync('pnpm audit', { stdio: 'inherit' });
} catch (error) {
  console.log('Security vulnerabilities found');
}

// Check for Rust dependencies if Cargo.toml exists
try {
  const cargoToml = readFileSync('apps/mobile/src-tauri/Cargo.toml', 'utf-8');
  if (cargoToml) {
    console.log('\nChecking Rust dependencies...');
    try {
      execSync('cd apps/mobile/src-tauri && cargo outdated', { stdio: 'inherit' });
    } catch (error) {
      console.log('Some Rust dependencies are outdated');
    }
    
    try {
      execSync('cd apps/mobile/src-tauri && cargo audit', { stdio: 'inherit' });
    } catch (error) {
      console.log('Rust security vulnerabilities found');
    }
  }
} catch (error) {
  // Cargo.toml doesn't exist, skip
}

console.log('\nDependency check complete!');

