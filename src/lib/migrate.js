require('dotenv').config();
const { createDbStore } = require('./db');

async function main() {
  const store = await createDbStore({ connectionString: process.env.DB_URL || '' });
  if (typeof store.runMigrations === 'function') {
    await store.runMigrations();
  }
  console.log('Database migrations completed successfully.');
}

main().catch((error) => {
  console.error('Migration failed:', error);
  process.exitCode = 1;
});
