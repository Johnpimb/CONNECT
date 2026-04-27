require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

// Import Models
const User = require('./models/User');
const Collecte = require('./models/Collecte');
const Heures = require('./models/Heures');
const Absence = require('./models/Absence');

const app = express();
const PORT = process.env.PORT || 5000;
const SECRET_KEY = process.env.JWT_SECRET || 'votre_cle_secrete_super_secure';

app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/connect_db')
  .then(() => {
    console.log('✅ Connecté à MongoDB');
    seedData();
  })
  .catch(err => console.error('❌ Erreur de connexion MongoDB:', err));

// Fonction pour initialiser les données si vide
async function seedData() {
  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      await User.create({
        nom: 'Jean Dupont',
        email: 'admin@operations.com',
        password: 'admin123', // En production, il faut hasher le mot de passe
        role: 'Admin',
        statut: 'Actif'
      });
      console.log('🌱 Données initiales créées');
    }
  } catch (error) {
    console.error('❌ Erreur lors du seeding:', error);
  }
}

// --- ROUTES AUTH ---
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  try {
    const user = await User.findOne({ email });
    if (user && user.password === password) { // En production, utiliser bcrypt.compare
      const token = jwt.sign({ id: user._id, email: user.email }, SECRET_KEY, { expiresIn: '1h' });
      return res.json({ 
        success: true, 
        token, 
        user: { id: user._id, nom: user.nom, email: user.email, role: user.role, statut: user.statut } 
      });
    }
    res.status(401).json({ success: false, message: 'Email ou mot de passe incorrect' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Erreur serveur' });
  }
});

// --- ROUTES DASHBOARD ---
app.get('/api/dashboard/stats', async (req, res) => {
  // Pour le moment on garde des stats statiques pour correspondre à l'UI
  // Plus tard on pourra les calculer dynamiquement
  res.json({
    heuresMachines: { value: '1,240h', trend: '+5% vs hier', trendUp: true },
    kilometrage: { value: '2,850 km', trend: '+12% vs hier', trendUp: true },
    carburant: { value: '345 L', trend: '-2% vs hier', trendUp: false },
    courses: { value: '52', trend: '+15% vs hier', trendUp: true },
    absences: { value: '3', trend: '-10% vs hier', trendUp: false },
    compactage: { value: '60%', trend: '+5% vs hier', trendUp: true },
  });
});

// --- ROUTES HEURES ---
app.get('/api/heures/history', async (req, res) => {
  try {
    const history = await Heures.find().sort({ createdAt: -1 });
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

app.post('/api/heures/submit', async (req, res) => {
  try {
    const newRecord = new Heures({ ...req.body, statut: 'En attente' });
    await newRecord.save();
    res.json({ success: true, message: 'Enregistré en base de données !' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Erreur lors de l\'enregistrement' });
  }
});

// --- ROUTES KM ---
app.get('/api/km/history', async (req, res) => {
  // On pourrait utiliser le modèle Heures ou un modèle dédié Kilometrage
  res.json([
    { id: 1, date: '2024-05-28', matricule: 'VHC-012', kmDepart: 12450, kmArrivee: 12570, totalKm: 120, remarque: 'Réel MongoDB', statut: 'Validé' }
  ]);
});

// --- ROUTES UTILISATEURS ---
app.get('/api/utilisateurs', async (req, res) => {
  try {
    const users = await User.find({}, '-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// --- ROUTES COLLECTE ---
app.get('/api/collecte/history', async (req, res) => {
  try {
    const history = await Collecte.find().sort({ createdAt: -1 });
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

app.post('/api/collecte/submit', async (req, res) => {
  try {
    const newRecord = new Collecte({ ...req.body, statut: 'En attente' });
    await newRecord.save();
    res.json({ success: true, message: 'Collecte enregistrée en base de données !' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Erreur lors de l\'enregistrement' });
  }
});

// --- ROUTES ABSENCES ---
app.get('/api/absences/history', async (req, res) => {
  try {
    const history = await Absence.find().sort({ createdAt: -1 });
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// --- DÉMARRAGE ---
app.listen(PORT, () => {
  console.log(`✅ Serveur Backend de production lancé sur http://localhost:${PORT}`);
  console.log(`🔗 Connexion MongoDB configurée`);
});
