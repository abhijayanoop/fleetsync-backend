import { Pool } from 'pg';
// import { env } from './environment.js';
import logger from './logger';
import env from './environment';

// This will be used in Exercise 1.2
// For now, it's a placeholder

let pool: Pool | null = null;

export const connectDatabase = async (): Promise<void> => {
  try {
    // Uncomment when DATABASE_URL is added to environment
    // pool = new Pool({
    //   connectionString: env.DATABASE_URL,
    //   max: 20,
    //   idleTimeoutMillis: 30000,
    //   connectionTimeoutMillis: 2000,
    // });

    // await pool.query('SELECT NOW()');
    // logger.info('✅ PostgreSQL connected successfully');

    logger.info('⏳ Database connection will be set up in Exercise 1.2');
  } catch (error) {
    logger.error('❌ Database connection error:', error);
    throw error;
  }
};

export const getPool = (): Pool => {
  if (!pool) {
    throw new Error('Database pool not initialized');
  }
  return pool;
};

// Graceful shutdown
export const closeDatabase = async (): Promise<void> => {
  if (pool) {
    await pool.end();
    logger.info('Database connection closed');
  }
};
