const mongoose = require('mongoose');

const absenceSchema = new mongoose.Schema({
  date: { type: String, required: true },
  matricule: { type: String, required: true },
  typeAbsence: { type: String, required: true },
  motif: { type: String, required: true },
  remarque: { type: String, default: '' },
  statut: { type: String, enum: ['En attente', 'Validé', 'Rejeté'], default: 'En attente' }
}, { timestamps: true });

module.exports = mongoose.model('Absence', absenceSchema);
