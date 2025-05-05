import express from 'express';
import { items, idCounter } from './dataStore.js';
import searchRoutes from './searchRoutes.js';

const app = express();
const port = process.env.PORT ?? 3000;

app.use(express.json());

app.get('/', (_req, res) => {
  res.send('Hello World!');
});

app.use(searchRoutes);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
