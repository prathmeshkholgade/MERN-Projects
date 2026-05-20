import Redis from "ioredis";
console.log("env");
console.log(process.env.REDIS_HOST);

const redisClient = new Redis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
  password: process.env.REDIS_PASSWORD,
});
redisClient.on("connect", () => {
  console.log("Redis Connected");
});
export default redisClient;
