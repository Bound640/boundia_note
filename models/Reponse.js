const mongoose = require('mongoose');

const reponseSchema = new mongoose.Schema(
  {
    contenu:  { type: String, required: true },
    auteur:   { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    question: { type: mongoose.Schema.Types.ObjectId, ref: 'Question' },
    votes:    { type: Number, default: 0 },
    meilleure: { type: Boolean, default: false },
    commentaires: [
      {
        contenu: { type: String, required: true },
        auteur:  { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Reponse', reponseSchema);