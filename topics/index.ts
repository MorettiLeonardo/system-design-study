import caching from './caching/index.ts';
import capacity from './capacity/index.ts';
import chat from './chat/index.ts';
import loadBalancing from './load-balancing/index.ts';
import networking from './networking/index.ts';
import newsFeed from './news-feed/index.ts';
import queues from './queues/index.ts';
import rateLimiting from './rate-limiting/index.ts';
import replication from './replication/index.ts';
import sharding from './sharding/index.ts';
import type { Topic } from './types.ts';
import urlShortener from './url-shortener/index.ts';

/** In learning order. Must match ids.json, which the server reads. */
export const topics: Topic[] = [
  capacity,
  networking,
  loadBalancing,
  caching,
  sharding,
  replication,
  queues,
  rateLimiting,
  urlShortener,
  chat,
  newsFeed,
];
