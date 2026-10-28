import { AppDataSource } from './data-source.js';

async function runMigrations() {
  try {
    await AppDataSource.initialize();
    const migrations = await AppDataSource.runMigrations();
    console.log(migrations.length ? `Executed ${migrations.length} migration(s).` : 'Database is already up to date.');
  } catch (error) {
    console.error('Migration failed:', error);
    process.exitCode = 1;
  } finally {
    if (AppDataSource.isInitialized) await AppDataSource.destroy();
  }
}
void runMigrations();
