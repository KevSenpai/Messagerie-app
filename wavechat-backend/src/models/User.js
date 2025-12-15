// src/models/User.js
const db = require('../config/db');
const bcrypt = require('bcryptjs');

const User = {
  async create(email, pseudo, password) {
    const password_hash = await bcrypt.hash(password, 12);
    const queryText = `
      INSERT INTO Utilisateurs(email, pseudo, password_hash, display_name)
      VALUES($1, $2, $3, $4)
      RETURNING user_id, email, pseudo, display_name, created_at
    `;
    const values = [email, pseudo, password_hash, pseudo];
    const { rows } = await db.query(queryText, values);
    return rows[0];
  },

  async findByEmail(email) {
    const queryText = 'SELECT * FROM Utilisateurs WHERE email = $1';
    const { rows } = await db.query(queryText, [email]);
    return rows[0];
  },

  async findByPseudo(pseudo) {
    const queryText = 'SELECT * FROM Utilisateurs WHERE pseudo = $1';
    const { rows } = await db.query(queryText, [pseudo]);
    return rows[0];
  },

  async comparePasswords(password, password_hash) {
    return await bcrypt.compare(password, password_hash);
  }
};

module.exports = User;