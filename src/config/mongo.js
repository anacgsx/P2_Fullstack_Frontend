const mongoose = require('mongoose');
const env = require('./env');

const connectMongo = async () => {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(env.mongoUri);
};

const clearMongoForTests = async () => {
  if (env.nodeEnv !== 'test') return;
  const collections = await mongoose.connection.db.collections();
  await Promise.all(collections.map((collection) => collection.deleteMany({})));
};

const closeMongo = async () => {
  if (mongoose.connection.readyState !== 0) await mongoose.connection.close();
};

module.exports = { connectMongo, clearMongoForTests, closeMongo };
