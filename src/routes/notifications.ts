import { Router, Request, Response } from 'express';
import { addNotification, getNotifications, markAsRead } from '../services/notificationStore.js';

const router = Router();

// POST /notifications
router.post('/notifications', (req: Request, res: Response) => {
  const { message, type } = req.body;
  const notification = {
    id: Date.now().toString(),
    message,
    type: type || 'info',
    timestamp: Date.now(),
    read: false,
  };
  addNotification(notification);
  res.status(201).json(notification);
});

// GET /notifications
router.get('/notifications', (_req: Request, res: Response) => {
  const notifications = getNotifications();
  res.json(notifications);
});

// PATCH /notifications/:id/read
router.patch('/notifications/:id/read', (req: Request, res: Response) => {
  const { id } = req.params;
  const notification = getNotifications().find(n => n.id === id);
  if (!notification) {
    return res.status(404).json({ error: 'Notification not found' });
  }
  markAsRead(id);
  res.json(notification);
});

export default router;
