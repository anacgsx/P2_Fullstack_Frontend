const app = require('./app');
const env = require('./config/env');
const { connectMongo } = require('./config/mongo');
const { initPostgres } = require('./config/postgres');

const start = async () => {
  await connectMongo();
  await initPostgres();
  app.listen(env.port, () => {
    console.log(`API rodando em http://localhost:${env.port}`);
    console.log(`Swagger disponível em http://localhost:${env.port}/api-docs`);
  });
};

start().catch((error) => {
  console.error('Erro ao iniciar a aplicação:', error);
  process.exit(1);
});
