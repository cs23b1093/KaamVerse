import redisClient from "./redis.setup";

export async function setRedisCatche (key: string, value: string, expiry: number) {
    redisClient.connect();
    const response = await redisClient.setEx(key, expiry, value);
    redisClient.quit();
    return response;
}