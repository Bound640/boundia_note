const User = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// INSCRIPTION
exports.inscription = async (req, res) => {
  try {
    const { prenom, nom, email, password } = req.body;

    const existe = await User.findOne({ email });
    if (existe) {
      return res.status(400).json({ message: 'Utilisateur existe déjà' });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHache = await bcrypt.hash(password, salt);

    const user = await User.create({ prenom, nom, email, password: passwordHache });

    res.status(201).json({ message: 'Inscription réussie' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error });
  }
};

// CONNEXION
exports.connexion = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Utilisateur introuvable' });
    }

    const correspond = await bcrypt.compare(password, user.password);
    if (!correspond) {
      return res.status(400).json({ message: 'Mot de passe incorrect' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.json({
      token,
      user: {
        id:     user._id,
        prenom: user.prenom,
        nom:    user.nom,
        email:  user.email
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error });
  }
};