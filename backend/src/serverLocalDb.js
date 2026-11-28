import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { createApp } from './app.js';
import { connectDB } from './config/db.js';
import { env, validateEnv } from './config/env.js';
import { seedDatabaseIfEmpty } from './seed/seedData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.resolve(__dirname, '..', '.mongodb-data');

async function startLocalServer() {
  validateEnv();
  fs.mkdirSync(dbPath, { recursive: true });

  const mongoServer = await MongoMemoryServer.create({
    instance: {
      dbPath,
      storageEngine: 'wiredTiger',
    },
  });

  const uri = mongoServer.getUri('the_haveli_heritage');
  await connectDB(uri);
  console.log(`Connected to local persistent MongoDB (${dbPath})`);

  await seedDatabaseIfEmpty();
  console.log('Hotel catalog verified in MongoDB');

  const app = createApp();
  const server = app.listen(env.port, () => {
    console.log(`The Haveli backend running on http://localhost:${env.port}`);
  });

  const shutdown = async () => {
    server.close();
    await mongoServer.stop();
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

startLocalServer().catch((err) => {
  console.error('Failed to start local backend server:', err.message);
  process.exit(1);
});
