const express = require('express');
const router = express.Router();
const auth = require('../middleware/user.middleware');
const ctrl = require('../controllers/reponse.controller');

router.post('/',                    auth, ctrl.creerReponse);
router.post('/:id/vote',            auth, ctrl.voteReponse);
router.patch('/:id/meilleure',      auth, ctrl.meilleureReponse);
router.post('/:id/commentaires',    auth, ctrl.commenter);

module.exports = router;