import express from 'express';
import authRoutes from './routes/auth.routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
  console.log('Response sent');
});

app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`);
});