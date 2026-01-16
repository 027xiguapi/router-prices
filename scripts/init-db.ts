#!/usr/bin/env tsx

import { seedDatabase } from '../lib/seed-data';

async function main() {
  console.log('Initializing database...');
  await seedDatabase();
  console.log('Database initialization complete!');
}

main().catch((error) => {
  console.error('Failed to initialize database:', error);
  process.exit(1);
});
