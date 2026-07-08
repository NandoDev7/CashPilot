import { App } from './app';
import { config } from './config';
import { logger } from './shared/logger';
import { db } from './shared/database/client';

const app = new App();

async function startServer(): Promise<void> {
  try {
    // Test database connection
    await db.$connect();
    logger.info('Database connected successfully');

    const server = app.getApp().listen(config.port, () => {
      logger.info(`Server running on port ${config.port} in ${config.nodeEnv} mode`);
    });

    // Graceful shutdown
    process.on('SIGTERM', async () => {
      logger.info('SIGTERM signal received: closing HTTP server');
      server.close(async () => {
        await db.$disconnect();
        logger.info('Database connection closed');
        process.exit(0);
      });
    });

    process.on('SIGINT', async () => {
      logger.info('SIGINT signal received: closing HTTP server');
      server.close(async () => {
        await db.$disconnect();
        logger.info('Database connection closed');
        process.exit(0);
      });
    });

  } catch (error) {
    logger.error('Failed to start server', error);
    process.exit(1);
  }
}

startServer();
