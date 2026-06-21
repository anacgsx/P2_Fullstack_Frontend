const mongoose = require('mongoose');

const motorcycleSchema = new mongoose.Schema({
  modelo: { type: String, required: true, trim: true },
  marca: { type: String, required: true, trim: true },
  cilindradas: { type: Number, required: true, min: 50 },
  ano: { type: Number, required: true, min: 1900 },
  preco: { type: Number, required: true, min: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Motorcycle', motorcycleSchema);
