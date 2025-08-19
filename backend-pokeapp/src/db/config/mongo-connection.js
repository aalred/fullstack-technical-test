const { MongoClient, ServerApiVersion } = require("mongodb");

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error(
    "The MONGODB_URI environment variable is not defined. Make sure you have a .env file in the backend."
  );
}

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

let db;

async function connectDB() {
  if (db) {
    return;
  }
  try {
    await client.connect();
    db = client.db();
  } catch (e) {
    throw e;
  }
}


function getDB() {
  if (!db) {
    throw new Error("Database is not connected. Call connectDB first.");
  }
  return db;
}

module.exports = { connectDB, getDB };
