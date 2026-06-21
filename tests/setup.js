const { connectMongo, clearMongoForTests, closeMongo } = require('../src/config/mongo');
const { initPostgres, closePostgres } = require('../src/config/postgres');

beforeAll(async () => {
  await connectMongo();
  await initPostgres();
  await clearMongoForTests();
});

afterAll(async () => {
  await closeMongo();
  await closePostgres();
});
