const express = require('express');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');
const routes = require('./routes');
const swaggerDocs = require('./docs/swagger');
const securityMiddlewares = require('./middlewares/security');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(securityMiddlewares);
app.use(express.json({ limit: '10kb' }));
app.use(morgan('dev'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));
app.use('/api', routes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
