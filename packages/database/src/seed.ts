import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

// Load .env from project root and apps/local-admin/.env.local
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../../apps/local-admin/.env.local') });

import { ensureFirstAdmin } from './ensureAdmin';

async function seed() {
  console.log('Connecting to MongoDB Atlas...');
  const force = process.argv.includes('--force');

  const result = await ensureFirstAdmin({
    force,
    cleanDummyData: force,
  });

  console.log('----------------------------------------------------');
  if (result.skipped) {
    console.log(`ℹ ${result.reason}`);
    console.log('  Existing administrator credentials were preserved.');
    console.log('  To force re-seeding from .env, run: npm run seed -- --force');
  } else {
    console.log(`✓ First admin seeded successfully from .env (first run):`);
    console.log(`  - Full Name: ${result.fullName}`);
    console.log(`  - Username:  ${result.username}`);
    console.log(`  - Email:     ${result.email}`);
    console.log(`  - Password:  [configured in .env]`);
    console.log('✓ Baseline Business Settings ready.');
  }
  console.log('----------------------------------------------------');

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seeding error:', err);
  process.exit(1);
});
