const mongoose = require('mongoose');

const collecteSchema = new mongoose.Schema({
  date: { type: String, required: true },
  matricule: { type: String, required: true },
  typeDechet: { type: String, required: true },
  poids: { type: Number, required: true },
  nombreCourses: { type: Number, required: true },
  compactage: { type: Number, default: 0 },
  remarque: { type: String, default: '' },
  statut: { type: String, enum: ['En attente', 'Validé', 'Rejeté'], default: 'En attente' }
}, { timestamps: true });

module.exports = mongoose.model('Collecte', collecteSchema);
