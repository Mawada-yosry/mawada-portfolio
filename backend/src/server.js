import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { connectDatabase } from './config/database.js';
import { seedDatabase } from './seed.js';
import { authRouter } from './routes/auth.routes.js';
import { portfolioRouter } from './routes/portfolio.routes.js';

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json({ limit: '5mb' }));

app.get('/api/health', (_request, response) => response.json({ status: 'ok' }));
app.use('/api/auth', authRouter);
app.use('/api/portfolio', portfolioRouter);

app.use((error, _request, response, _next) => {
  console.error(error);
  response.status(500).json({ message: 'Internal server error' });
});

const startServer = async () => {
  await connectDatabase();
  await seedDatabase();
  app.listen(process.env.PORT || 5000, () => console.log(`API running on http://localhost:${process.env.PORT || 5000}`));
};

startServer().catch((error) => {
  console.error(error);
  process.exit(1);
});
