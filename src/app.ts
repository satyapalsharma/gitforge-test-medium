import express from 'express';
import itemRoutes from './routes/itemRoutes.js';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/items', itemRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
