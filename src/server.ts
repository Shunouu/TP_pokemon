import express, { Express } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import attaqueRoutes from './routes/attaqueRoutes';
import pokemonRoutes from './routes/pokemonRoutes';
import dresseurRoutes from './routes/dresseurRoutes';
import combatRoutes from './routes/combatRoutes';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, '../public')));

app.get('/', (_req, res) => {
  res.render('index');
});

app.get('/api', (_req, res) => {
  res.json({
    message: 'API REST Pokémon - Système de jeu simplifié',
    version: '1.0.0',
    endpoints: {
      attaques: '/api/attaques',
      pokemons: '/api/pokemons',
      dresseurs: '/api/dresseurs',
      combats: '/api/combats',
    },
  });
});

app.use('/api/attaques', attaqueRoutes);
app.use('/api/pokemons', pokemonRoutes);
app.use('/api/dresseurs', dresseurRoutes);
app.use('/api/combats', combatRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
  console.log(`Interface web: http://localhost:${PORT}`);
  console.log(`API disponible sur http://localhost:${PORT}/api`);
});

export default app;
