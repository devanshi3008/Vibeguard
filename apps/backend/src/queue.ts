import { Queue } from 'bullmq';
import IORedis from 'ioredis';

export const redisConnection = new IORedis({
  host: '127.0.0.1',
  port: 6379,
  maxRetriesPerRequest: null,
  retryStrategy: (times) => Math.min(times * 100, 3000),
});

redisConnection.on('error', (err) => console.warn('Redis error:', err.message));

export const scanQueue = new Queue('scan-jobs', { connection: redisConnection as any });