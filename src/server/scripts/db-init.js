import fs from 'fs';
import path from 'path';
import Database from 'better-sqlite3';

try {
  const dbPath = path.join(process.cwd(), 'sweetcraft.db');
  const db = new Database(dbPath);

  const schemaPath = path.join(process.cwd(), 'src/database/schema.sql');
  const schema = fs.readFileSync(schemaPath, 'utf-8');
  db.exec(schema);

  const seedPath = path.join(process.cwd(), 'src/database/seed.sql');
  const seedData = fs.readFileSync(seedPath, 'utf-8');
  db.exec(seedData);

  console.log('✅ Database initialized and seeded (JS script).');
  db.close();
  process.exit(0);
} catch (err) {
  console.error('❌ DB init failed:', err);
  process.exit(1);
}
