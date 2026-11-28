import { createApp } from './app.js';
import { connectDB } from './config/db.js';
import { env, validateEnv } from './config/env.js';
import { seedDatabaseIfEmpty } from './seed/seedData.js';

async function startServer() {
  validateEnv();
  await connectDB(env.mongodbUri);
  console.log('Connected to MongoDB');

  await seedDatabaseIfEmpty();
  console.log('Hotel catalog verified in MongoDB');

  const app = createApp();
  app.listen(env.port, () => {
    console.log(`The Haveli backend running on http://localhost:${env.port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start backend server:', err.message);
  process.exit(1);
});
