// const express = require("express");
// const dotenv = require("dotenv");
// const mysql = require("./Config/db");
// const authrouts =require("./Routers/auth.routes");
// dotenv.config();

// const app = express();

// /* Middleware */
// app.use(express.json()); 
// app.use(express.urlencoded({ extended: true })); // parse form data

// // Routes
// app.use('/api/auth',authrouts);


// /* Server */
// const PORT = process.env.PORT || 4000;
// app.listen(PORT, () => {
//   console.log(`Server is running PORT:${PORT}`);
// });
// app.js
// const express = require("express");
// const dotenv = require("dotenv");
// const mysql = require("./Config/db");
// const authRoutes = require("./Routers/auth.routes");
// const { createClient } = require("redis"); // Redis client

// dotenv.config();

// const app = express();

// /* Middleware */
// app.use(express.json());
// app.use(express.urlencoded({ extended: true })); // parse form data

// // --- Redis Setup ---
// const redisClient = createClient({
//   url: process.env.REDIS_URL || "redis://127.0.0.1:6379"
// });

// redisClient.on("error", (err) => console.error("Redis Client Error", err));

// (async () => {
//   await redisClient.connect();
//   console.log("Connected to Redis!");
// })();

// // --- Redis caching middleware example ---
// async function cache(req, res, next) {
//   const key = req.originalUrl; // unique key per URL
//   try {
//     const cachedData = await redisClient.get(key);
//     if (cachedData) {
//       console.log("Serving from Redis cache");
//       return res.send(JSON.parse(cachedData));
//     }
//     next();
//   } catch (err) {
//     console.error("Redis error:", err);
//     next();
//   }
// }

// // Routes
// app.use("/api/auth", authRoutes);

// // Example route with Redis caching
// app.get("/api/data", cache, async (req, res) => {
//   // Simulate fetching data from MySQL
//   const data = { message: "Hello, this is fresh data from MySQL!" };

//   // Store in Redis for 10 seconds
//   await redisClient.setEx(req.originalUrl, 10, JSON.stringify(data));

//   res.json(data);
// });

// /* Server */
// const PORT = process.env.PORT || 4000;
// app.listen(PORT, () => {
//   console.log(`Server is running on PORT: ${PORT}`);
// });

// app.js
const express = require("express");
const dotenv = require("dotenv");
const mysql = require("./Config/db");
const authRoutes = require("./Routers/auth.routes");
const cache = require("./Middlewares/RedisCache"); 
const redisClient = require("./Config/redisClient"); 

dotenv.config();

const app = express();

// Middleware 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);

// Example route with Redis caching
app.get("/api/data", cache, async (req, res) => {
  // Simulate fetching data from MySQL
  const data = { message: "Hello, this is fresh data from MySQL!" };

  // Store in Redis for 10 seconds
  await redisClient.setEx(req.originalUrl, 10, JSON.stringify(data));

  res.json(data);
});

//Server 
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server is running on PORT: ${PORT}`);
});
