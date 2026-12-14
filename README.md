# Checkpoint REST API — GoMyCode

API REST construite avec **Node.js**, **Express** et **Mongoose** pour gérer une collection d'utilisateurs (CRUD).

## Structure du projet

```
config/
  .env
models/
  User.js
server.js
package.json
```

## Installation

```bash
npm install
```

## Configuration

Renseigner `config/.env` :

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/rest_api_checkpoint
```

> Remplacer `MONGO_URI` par votre chaîne de connexion locale ou Mongo Atlas.

## Lancement

```bash
npm start
```

## Routes disponibles

| Méthode | Route         | Description                               |
| ------- | ------------- | ----------------------------------------- |
| GET     | `/users`      | Retourne tous les utilisateurs            |
| POST    | `/users`      | Ajoute un nouvel utilisateur              |
| PUT     | `/users/:id`  | Modifie un utilisateur par son id         |
| DELETE  | `/users/:id`  | Supprime un utilisateur par son id        |

### Exemple de corps de requête (POST / PUT)

```json
{
  "name": "Bella",
  "email": "bella@example.com",
  "age": 22
}
```

Chaque route peut être testée avec **Postman**.
