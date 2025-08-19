const { getDB } = require("./mongo-connection");

async function createCollections() {
  try {
    const db = getDB();
    const collectionExists = await db
      .listCollections({ name: "trainers" })
      .hasNext();
    if (!collectionExists) {
      await db.createCollection("trainers");
    }
  } catch (e) { throw e; }
}

module.exports = { createCollections };