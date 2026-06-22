const User = require('../models/user.model');

// PROFIL UTILISATEUR
exports.profil = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password')
      .populate('questions', 'titre createdAt votes')
      .populate('reponses', 'contenu createdAt votes');

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur introuvable' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error });
  }
};