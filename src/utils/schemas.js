const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().min(3).max(120).required(),
  email: Joi.string().email().max(160).required(),
  password: Joi.string().min(8).max(80).required()
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const updateUserSchema = Joi.object({
  name: Joi.string().min(3).max(120),
  email: Joi.string().email().max(160),
  password: Joi.string().min(8).max(80),
  role: Joi.string().valid('admin', 'user')
}).min(1);

const carSchema = Joi.object({
  modelo: Joi.string().min(2).max(80).required(),
  marca: Joi.string().min(2).max(80).required(),
  ano: Joi.number().integer().min(1900).max(2100).required(),
  cor: Joi.string().min(2).max(40).required(),
  preco: Joi.number().min(0).required()
});

const motorcycleSchema = Joi.object({
  modelo: Joi.string().min(2).max(80).required(),
  marca: Joi.string().min(2).max(80).required(),
  cilindradas: Joi.number().integer().min(50).required(),
  ano: Joi.number().integer().min(1900).max(2100).required(),
  preco: Joi.number().min(0).required()
});

const clothingBrandSchema = Joi.object({
  nome: Joi.string().min(2).max(80).required(),
  segmento: Joi.string().min(2).max(80).required(),
  paisOrigem: Joi.string().min(2).max(80).required(),
  anoFundacao: Joi.number().integer().min(1800).max(2100).required(),
  ativa: Joi.boolean().default(true)
});

module.exports = {
  registerSchema,
  loginSchema,
  updateUserSchema,
  carSchema,
  motorcycleSchema,
  clothingBrandSchema
};
