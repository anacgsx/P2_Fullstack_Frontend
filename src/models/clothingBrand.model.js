const mongoose = require('mongoose');

const clothingBrandSchema = new mongoose.Schema({
  nome: { type: String, required: true, trim: true },
  segmento: { type: String, required: true, trim: true },
  paisOrigem: { type: String, required: true, trim: true },
  anoFundacao: { type: Number, required: true, min: 1800 },
  ativa: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('ClothingBrand', clothingBrandSchema);
