// Middleware/cache.js
const redisClient = require("../Config/redisClient");

async function cache(req, res, next) {
  const key = req.originalUrl; 
  try {
    const cachedData = await redisClient.get(key);
    if (cachedData) {
      console.log("Serving from Redis cache");
      return res.send(JSON.parse(cachedData));
    }
    next();
  } catch (err) {
    console.error("Redis error:", err);
    next();
  }
}

module.exports = cache;
