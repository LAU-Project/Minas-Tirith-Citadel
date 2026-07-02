import express from 'express';
import authRoutes from './routes/auth.routes.js';

const app = express();
import cors from 'cors';

import dotenv from 'dotenv';
dotenv.config();

app.use(cors({
  origin: ['https://epi-center-one.vercel.app', 'http://localhost:5173'],
  credentials: true,
}));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);

app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('ERREUR:', err.message);
  res.status(500).json({ message: err.message });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});