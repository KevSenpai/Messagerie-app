// src/config/db.js
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Fonction de connexion avec tentatives automatiques (Retry Logic)
const connectDB = async () => {
  let retries = 10; // On essaiera 10 fois
  while (retries) {
    try {
      const client = await pool.connect();
      console.log('✅ Connecté à la base de données PostgreSQL avec succès.');
      client.release();
      break; // Succès ! On sort de la boucle
    } catch (err) {
      console.log(`⏳ La BDD n'est pas encore prête. Nouvelle tentative dans 5s... (${retries} essais restants)`);
      retries -= 1;
      // Pause de 5 secondes avant de recommencer
      await new Promise(res => setTimeout(res, 5000));
    }
  }
};

// On lance la tentative de connexion
connectDB();

module.exports = {
  query: (text, params) => pool.query(text, params),
};