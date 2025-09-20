import { initializeDatabase } from '../../database/index.js';

(async () => {
  try {
    initializeDatabase();
    console.log('✅ Database initialized and seeded.');
    process.exit(0);
  } catch (err) {
    console.error('❌ DB init failed:', err);
    process.exit(1);
  }
})();
