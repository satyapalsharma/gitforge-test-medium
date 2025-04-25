import express from 'express';
import authRouter from './routes/authRoutes';
import { authenticate } from './middleware/authMiddleware';
import dashboardRouter from './routes/dashboardRouter';

const app = express();
app.use(express.json());

app.use('/auth', authRouter);
app.use('/api/dashboard', dashboardRouter);

app.get('/profile', authenticate, (req, res) => {
  res.json({ userId: (req as any).userId });
});

app.listen(3000, () => console.log('Server running on :3000'));
