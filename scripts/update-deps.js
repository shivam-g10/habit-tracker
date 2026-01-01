#!/usr/bin/env node

import { execSync } from 'child_process';
import { readFileSync } from 'fs';
import { createInterface } from 'readline';

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (query) =>
  new Promise((resolve) => rl.question(query, resolve));

async function updateDependencies() {
  console.log('Dependency Update Tool\n');

  const updateType = await question(
    'What type of update? (major/minor/patch/all): '
  );

  try {
    if (updateType === 'all' || updateType === 'minor' || updateType === 'patch') {
      console.log('\nUpdating npm dependencies...');
      execSync('pnpm update', { stdio: 'inherit' });
    }

    if (updateType === 'all' || updateType === 'major') {
      console.log('\nFor major updates, please review and update manually');
      console.log('Run: pnpm update --latest');
    }

    // Update Rust dependencies if needed
    try {
      const cargoToml = readFileSync('apps/mobile/src-tauri/Cargo.toml', 'utf-8');
      if (cargoToml) {
        const updateRust = await question('\nUpdate Rust dependencies? (y/n): ');
        if (updateRust === 'y') {
          console.log('Updating Rust dependencies...');
          execSync('cd apps/mobile/src-tauri && cargo update', { stdio: 'inherit' });
        }
      }
    } catch (error) {
        // Cargo.toml doesn't exist, skip
    }

    console.log('\nRunning tests after update...');
    execSync('pnpm test', { stdio: 'inherit' });

    console.log('\nDependency update complete!');
  } catch (error) {
    console.error('Error updating dependencies:', error.message);
    process.exit(1);
  } finally {
    rl.close();
  }
}

updateDependencies();

