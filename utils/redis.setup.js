import { createClient } from 'redis';

const redisClient = createClient({
    url: process.env.REDIS_URL
})

redisClient.on('error', (err) => console.log('Error occured while creating redis client, Error', err));

export default redisClient;