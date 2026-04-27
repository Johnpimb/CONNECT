const mongoose = require('mongoose');

const heuresSchema = new mongoose.Schema({
  date: { type: String, required: true },
  matricule: { type: String, required: true },
  heures: { type: Number, required: true },
  kilometrage: { type: Number, required: true },
  carburant: { type: Number, required: true },
  remarque: { type: String, default: '' },
  statut: { type: String, enum: ['En attente', 'Validé', 'Rejeté'], default: 'En attente' }
}, { timestamps: true });

module.exports = mongoose.model('Heures', heuresSchema);
