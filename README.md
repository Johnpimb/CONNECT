# Opérations - Système de Gestion

Système professionnel de gestion des opérations (Heures Machines, Collecte, Absences) avec Next.js et MongoDB.

## 🚀 Stratégie de Mise en Ligne

Pour mettre cette application en ligne tout en gardant la possibilité de la modifier facilement, nous allons utiliser une architecture moderne basée sur **GitHub**.

### 1. Versioning (GitHub) - **INDISPENSABLE pour modifier le futur**
- Créez un compte sur [GitHub](https://github.com/).
- Créez un nouveau dépôt (Repository) privé.
- Poussez votre code vers GitHub. Cela vous permettra de faire des modifications sur votre PC et de les "envoyer" en ligne d'un seul clic.

### 2. Base de Données (MongoDB Atlas)
- Au lieu d'un MongoDB local, créez un compte gratuit sur [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
- Créez un cluster "Shared" (Gratuit).
- Récupérez votre lien de connexion (Connection String) pour le mettre dans vos variables d'environnement.

### 3. Hébergement Backend (Render ou Railway)
- Connectez votre compte GitHub à [Render.com](https://render.com/).
- Créez un "Web Service" pointant vers le dossier `backend/`.
- Render déploiera automatiquement votre serveur Node.js.

### 4. Hébergement Frontend (Vercel)
- Connectez votre GitHub à [Vercel.com](https://vercel.com/).
- Importez le projet. Vercel détectera automatiquement Next.js.
- Configurez `NEXT_PUBLIC_API_URL` pour pointer vers l'URL de votre backend Render.

---

## 🛠️ Comment ajouter des fonctionnalités plus tard ?

C'est l'avantage de cette méthode :
1. Vous faites vos modifications sur votre ordinateur dans cet IDE.
2. Vous testez localement.
3. Vous faites un `git push` (envoyer vers GitHub).
4. **Vercel et Render détecteront automatiquement le changement** et mettront à jour votre site en ligne en quelques secondes, sans que vous ayez à refaire toute l'installation !

## 📁 Structure du Projet
- `/src` : Frontend Next.js (Interface utilisateur).
- `/backend` : API Express & Modèles MongoDB.
- `AGENTS.md` : Instructions spécifiques au projet.
