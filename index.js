const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectBD = require('./config/db');

dotenv.config();

const app = express();
connectBD();

app.use(express.json());
app.use(cors({ origin: '*' }));

// ── Routes ──────────────────────────────────────
const authRoute     = require('./routes/auth.routes');
const userRoute     = require('./routes/user.route');
const questionRoute = require('./routes/question.routes');
const reponseRoute  = require('./routes/reponse.routes');

app.use('/api/auth',      authRoute);
app.use('/api/users',     userRoute);
app.use('/api/questions', questionRoute);
app.use('/api/reponses',  reponseRoute);

app.get('/', (req, res) => res.send('Bienvenue sur mon serveur'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});