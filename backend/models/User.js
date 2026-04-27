const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['Admin', 'Utilisateur', 'Superviseur'], default: 'Utilisateur' },
  statut: { type: String, enum: ['Actif', 'Inactif'], default: 'Actif' },
  derniereConnexion: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
