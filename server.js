// Chargement des variables d'environnement depuis config/.env
require("dotenv").config({ path: "./config/.env" });

const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/User"); // Importation du modèle User

// Initialisation de l'application Express
const app = express();

// Middleware : permet de lire le JSON envoyé dans le corps des requêtes
app.use(express.json());

// Connexion à la base de données MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connecté à MongoDB"))
  .catch((err) => console.error("Erreur de connexion MongoDB :", err.message));

// ───────────────────────── ROUTES REST API ─────────────────────────

// GET : retourner tous les utilisateurs
app.get("/users", async (req, res) => {
  try {
    const users = await User.find(); // Récupère tous les documents de la collection
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST : ajouter un nouvel utilisateur à la base de données
app.post("/users", async (req, res) => {
  try {
    const newUser = new User(req.body); // Crée un utilisateur à partir du corps de la requête
    const savedUser = await newUser.save(); // Sauvegarde en base
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT : éditer un utilisateur par son id
app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id, // id passé dans l'URL
      req.body, // nouvelles données
      { new: true, runValidators: true } // retourne le doc mis à jour + applique les validations
    );
    if (!updatedUser)
      return res.status(404).json({ message: "Utilisateur introuvable" });
    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE : supprimer un utilisateur par son id
app.delete("/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser)
      return res.status(404).json({ message: "Utilisateur introuvable" });
    res.status(200).json({ message: "Utilisateur supprimé avec succès" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ────────────────────────── DÉMARRAGE SERVEUR ──────────────────────────

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Serveur lancé sur le port ${PORT}`));

// Exportation de l'app (utile pour les tests automatisés)
module.exports = app;
