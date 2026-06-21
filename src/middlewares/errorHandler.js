const env = require('../config/env');

module.exports = (error, req, res, next) => {
  if (error.name === 'ValidationError') {
    return res.status(400).json({ error: 'Erro de validação.', details: error.message });
  }
  if (error.name === 'CastError') {
    return res.status(400).json({ error: 'ID inválido.' });
  }
  if (error.code === '23505') {
    return res.status(409).json({ error: 'E-mail já cadastrado.' });
  }
  return res.status(error.status || 500).json({
    error: error.message || 'Erro interno do servidor.',
    ...(env.nodeEnv === 'development' && { stack: error.stack })
  });
};
