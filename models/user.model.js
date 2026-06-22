const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    prenom: { type: String, required: true },
    nom:    { type: String, required: true },
    email:  { type: String, required: true, unique: true },
    password: { type: String, required: true },
    questions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
    reponses:  [{ type: mongoose.Schema.Types.ObjectId, ref: 'Reponse' }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);