import { Router, Request, Response } from 'express';
import {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
} from '../services/itemService.js';

const router = Router();

// GET /items
router.get('/', (_req: Request, res: Response) => {
  const items = getAllItems();
  res.status(200).json(items);
});

// GET /items/:id
router.get('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: 'Invalid id' });
    return;
  }
  const item = getItemById(id);
  if (!item) {
    res.status(404).json({ error: 'Item not found' });
    return;
  }
  res.status(200).json(item);
});

// POST /items
router.post('/', (req: Request, res: Response) => {
  const { name, description } = req.body;
  if (!name || !description) {
    res.status(400).json({ error: 'name and description are required' });
    return;
  }
  const newItem = createItem(name, description);
  res.status(201).json(newItem);
});

// PUT /items/:id
router.put('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: 'Invalid id' });
    return;
  }
  const updates = req.body;
  const updatedItem = updateItem(id, updates);
  if (!updatedItem) {
    res.status(404).json({ error: 'Item not found' });
    return;
  }
  res.status(200).json(updatedItem);
});

// DELETE /items/:id
router.delete('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: 'Invalid id' });
    return;
  }
  const deletedItem = deleteItem(id);
  if (!deletedItem) {
    res.status(404).json({ error: 'Item not found' });
    return;
  }
  res.status(200).json(deletedItem);
});

export default router;
