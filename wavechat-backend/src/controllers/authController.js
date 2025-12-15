const User = require('../models/User');
const { generateTokens } = require('../services/tokenService');
const { validationResult } = require('express-validator');

exports.register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, pseudo, password } = req.body;

  try {
    if (await User.findByEmail(email)) return res.status(409).json({ message: 'Email déjà pris.' });
    if (await User.findByPseudo(pseudo)) return res.status(409).json({ message: 'Pseudo déjà pris.' });

    const newUser = await User.create(email, pseudo, password);
    const tokens = generateTokens(newUser.user_id);

    res.status(201).json({ message: 'Inscription réussie.', user: newUser, tokens });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};

exports.login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, password } = req.body;

  try {
    const user = await User.findByEmail(email);
    if (!user || !(await User.comparePasswords(password, user.password_hash))) {
      return res.status(401).json({ message: 'Identifiants incorrects.' });
    }

    const tokens = generateTokens(user.user_id);
    res.json({ message: 'Connexion réussie.', user, tokens });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};