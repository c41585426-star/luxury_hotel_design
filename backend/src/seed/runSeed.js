import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { env, validateEnv } from '../config/env.js';
import { seedDatabaseIfEmpty } from './seedData.js';

async function run() {
  validateEnv();
  await connectDB(env.mongodbUri);
  await seedDatabaseIfEmpty();
  console.log('Seed completed successfully.');
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
