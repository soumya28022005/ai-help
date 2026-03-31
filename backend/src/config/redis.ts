import Redis from 'ioredis';
import { config } from './env';
import { logger } from '../utils/logger';

let redisClient: Redis | null = null;

export function getRedisClient() {
  if (redisClient) return redisClient;

  redisClient = new Redis(config.REDIS_URL, {
    lazyConnect: true,
    maxRetriesPerRequest: 1,
    enableReadyCheck: true,
    retryStrategy(attempt) {
      if (attempt > 3) return null;
      return Math.min(250 * attempt, 1000);
    },
  });

  redisClient.on('connect', () => logger.info('Redis connected'));
  redisClient.on('error', (error) => logger.warn(`Redis error: ${error.message}`));

  return redisClient;
}

export async function connectRedis() {
  const client = getRedisClient();
  if (client.status !== 'ready') {
    await client.connect().catch(() => undefined);
  }
  if (client.status === 'ready') {
    await client.ping();
  }
}
