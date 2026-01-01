#!/usr/bin/env node

import { execSync } from 'child_process';

console.log('Generating changelog...\n');

try {
  // Use changesets to generate changelog
  execSync('pnpm changeset', { stdio: 'inherit' });
  console.log('\nChangelog generation complete!');
} catch (error) {
  console.error('Error generating changelog:', error.message);
  console.log('\nFalling back to git log...');
  
  try {
    const gitLog = execSync(
      'git log --pretty=format:"- %s (%h)" --since="1 week ago"',
      { encoding: 'utf-8' }
    );
    console.log('\nRecent commits:');
    console.log(gitLog);
  } catch (gitError) {
    console.error('Error reading git log:', gitError.message);
  }
}

