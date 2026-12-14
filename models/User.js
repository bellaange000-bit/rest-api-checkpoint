// Importation de mongoose pour définir le schéma et le modèle
const mongoose = require("mongoose");

// Définition du schéma d'un utilisateur
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // Nom de l'utilisateur (obligatoire)
    email: { type: String, required: true, unique: true }, // Email unique (obligatoire)
    age: { type: Number }, // Âge de l'utilisateur (optionnel)
  },
  { timestamps: true } // Ajoute automatiquement les champs createdAt et updatedAt
);

// Exportation du modèle "User" pour l'utiliser dans server.js
module.exports = mongoose.model("User", userSchema);
