const express = require('express');
const router = express.Router();
const auth = require('../middleware/user.middleware');
const {
  listeQuestions,
  creerQuestion,
  detailQuestion,
  voteQuestion
} = require('../controllers/question.controller');

router.get('/',      listeQuestions);
router.get('/:id',   detailQuestion);
router.post('/',     auth, creerQuestion);
router.post('/:id/vote', auth, voteQuestion);

module.exports = router;