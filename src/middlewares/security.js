const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const securityMiddlewares = [
  helmet(),
  cors({ origin: '*', methods: ['GET', 'POST', 'PUT', 'DELETE'] }),
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Muitas requisições. Tente novamente mais tarde.' }
  })
];

module.exports = securityMiddlewares;
