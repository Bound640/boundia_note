const Reponse = require('../models/Reponse');
const Question = require('../models/Question');
const User = require('../models/user.model');

// CRÉER UNE RÉPONSE
exports.creerReponse = async (req, res) => {
  try {
    const reponse = await Reponse.create({
      contenu:  req.body.contenu,
      question: req.body.questionId,
      auteur:   req.user.id
    });

    // Lier la réponse à la question
    await Question.findByIdAndUpdate(req.body.questionId, {
      $push: { reponses: reponse._id }
    });

    // Lier la réponse au profil utilisateur
    await User.findByIdAndUpdate(req.user.id, {
      $push: { reponses: reponse._id }
    });

    res.status(201).json(reponse);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error });
  }
};

// VOTER UNE RÉPONSE
exports.voteReponse = async (req, res) => {
  try {
    const { valeur } = req.body; // +1 ou -1

    if (valeur !== 1 && valeur !== -1) {
      return res.status(400).json({ message: 'Valeur invalide (1 ou -1)' });
    }

    const reponse = await Reponse.findById(req.params.id);
    if (!reponse) {
      return res.status(404).json({ message: 'Réponse introuvable' });
    }

    reponse.votes += valeur;
    await reponse.save();

    res.json(reponse);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error });
  }
};

// MEILLEURE RÉPONSE
exports.meilleureReponse = async (req, res) => {
  try {
    const reponse = await Reponse.findById(req.params.id);
    if (!reponse) {
      return res.status(404).json({ message: 'Réponse introuvable' });
    }

    // Vérifier que c'est l'auteur de la question qui valide
    const question = await Question.findById(reponse.question);
    if (question.auteur.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Seul l\'auteur peut choisir la meilleure réponse' });
    }

    // Remettre toutes les réponses à false
    await Reponse.updateMany({ question: reponse.question }, { meilleure: false });

    reponse.meilleure = true;
    await reponse.save();

    res.json(reponse);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error });
  }
};

// COMMENTER UNE RÉPONSE
exports.commenter = async (req, res) => {
  try {
    const reponse = await Reponse.findById(req.params.id);
    if (!reponse) {
      return res.status(404).json({ message: 'Réponse introuvable' });
    }

    reponse.commentaires.push({
      contenu: req.body.contenu,
      auteur:  req.user.id
    });

    await reponse.save();
    res.json(reponse);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error });
  }
};