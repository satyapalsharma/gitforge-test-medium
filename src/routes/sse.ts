import { Router, Request, Response } from 'express';
import notificationEmitter from '../services/notificationEmitter.js';

const router = Router();

// GET /sse/notifications
router.get('/sse/notifications', (req: Request, res: Response) => {
  // Set SSE headers
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
  });

  // Send initial retry directive
  res.write('retry: 10000\n\n');

  // Define listener
  const onNotification = (notification: any) => {
    res.write(`data: ${JSON.stringify(notification)}\n\n`);
  };

  // Subscribe to events
  notificationEmitter.on('notification', onNotification);

  // Clean up on client disconnect
  req.on('close', () => {
    notificationEmitter.off('notification', onNotification);
  });
});

export default router;
