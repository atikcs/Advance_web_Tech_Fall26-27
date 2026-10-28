
import { AppDataSource } from './data-source.js';

async function revertMigration() {
  try {
    await AppDataSource.initialize();

    await AppDataSource.undoLastMigration();

    console.log('Last migration reverted successfully.');
  } catch (error) {
    console.error('Migration revert failed:', error);
    process.exitCode = 1;
  } finally {
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }
  }
}

void revertMigration();
