const Question = require('../models/Question');
const User = require('../models/user.model');

// LISTE DES QUESTIONS
exports.listeQuestions = async (req, res) => {
  try {
    const { tri, tag, recherche } = req.query;

    let filtre = {};
    if (tag) filtre.tags = tag;
    if (recherche) filtre.titre = { $regex: recherche, $options: 'i' };

    let query = Question.find(filtre).populate('auteur', 'prenom nom');

    if (tri === 'votes') {
      query = query.sort({ votes: -1 });
    } else if (tri === 'sans_reponse') {
      filtre.reponses = { $size: 0 };
      query = Question.find(filtre).populate('auteur', 'prenom nom').sort({ createdAt: -1 });
    } else {
      query = query.sort({ createdAt: -1 });
    }

    const questions = await query;
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error });
  }
};

// CRÉER UNE QUESTION
exports.creerQuestion = async (req, res) => {
  try {
    const question = await Question.create({
      titre:       req.body.titre,
      description: req.body.description,
      tags:        req.body.tags,
      auteur:      req.user.id
    });

    // Ajouter la question au profil utilisateur
    await User.findByIdAndUpdate(req.user.id, {
      $push: { questions: question._id }
    });

    res.status(201).json(question);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error });
  }
};

// DÉTAIL D'UNE QUESTION
exports.detailQuestion = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id)
      .populate('auteur', 'prenom nom')
      .populate({
        path: 'reponses',
        populate: [
          { path: 'auteur', select: 'prenom nom' },
          { path: 'commentaires.auteur', select: 'prenom nom' }
        ]
      });

    if (!question) {
      return res.status(404).json({ message: 'Question introuvable' });
    }

    res.json(question);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error });
  }
};

// VOTER UNE QUESTION
exports.voteQuestion = async (req, res) => {
  try {
    const { valeur } = req.body; // +1 ou -1

    if (valeur !== 1 && valeur !== -1) {
      return res.status(400).json({ message: 'Valeur invalide (1 ou -1)' });
    }

    const question = await Question.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ message: 'Question introuvable' });
    }

    question.votes += valeur;
    await question.save();

    res.json(question);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error });
  }
};