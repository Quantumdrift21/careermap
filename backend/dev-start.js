// Dev startup: launches an in-memory MongoDB then starts the Express server
const { MongoMemoryServer } = require('mongodb-memory-server');

(async () => {
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  process.env.MONGO_URI = uri;
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-key';
  console.log(`[dev] In-memory MongoDB started at ${uri}`);

  // Now load the main app
  require('./src/index.js');

  process.on('SIGINT', async () => {
    await mongod.stop();
    process.exit(0);
  });
})();
