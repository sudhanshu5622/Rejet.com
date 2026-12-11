require('dotenv').config();
const http = require('http');
const env = require('./src/config/env'); // validates required variables (exits if missing)
const app = require('./src/app');
const connectDB = require('./src/config/db');

const server = http.createServer(app);

connectDB()
  .then(() => {
    server.listen(env.port, () => console.log(`ReJET API running on port ${env.port}`));
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });
