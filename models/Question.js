const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    titre:       { type: String, required: true },
    description: { type: String, required: true },
    tags:        { type: [String], default: [] },
    auteur:      { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    votes:       { type: Number, default: 0 },
    reponses:    [{ type: mongoose.Schema.Types.ObjectId, ref: 'Reponse' }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Question', questionSchema);