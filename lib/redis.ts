import { createClient, RedisClientType } from "redis";

declare global {
  // Allow global var in dev (avoids reconnect spam)
  var redisClient: RedisClientType | undefined;
}

let client: RedisClientType;

if (!global.redisClient) {
  client = createClient({
    url: "redis://127.0.0.1:6379",
  });

  client.on("error", (err) => {
    console.error("Redis Client Error", err);
  });

  global.redisClient = client;
} else {
  client = global.redisClient;
}

export async function getRedis(): Promise<RedisClientType> {
  if (!client.isOpen) {
    await client.connect();
  }
  return client;
}
