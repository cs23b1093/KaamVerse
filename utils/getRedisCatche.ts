import redisClient from "./redis.setup";

export async function getCacheData (key: string) {
    await redisClient.connect();
    const data = await redisClient.get(key);
    redisClient.quit();
    return data ? JSON.parse(data) : null;
}