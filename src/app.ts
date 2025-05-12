import express from 'express';
import itemRoutes from './routes/itemRoutes.js';
import notificationRoutes from './routes/notifications.js';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/items', itemRoutes);
app.use('/api', notificationRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;
