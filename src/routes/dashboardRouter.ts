import { Router } from 'express';
import DashboardService from '../services/dashboardService';

const router = Router();

// GET /stats
router.get('/stats', async (_req, res) => {
  try {
    const stats = await DashboardService.getStats();
    res.json(stats);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /widgets
router.get('/widgets', async (_req, res) => {
  try {
    const widgets = await DashboardService.getWidgets();
    res.json(widgets);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /metrics
router.get('/metrics', async (_req, res) => {
  try {
    const metrics = await DashboardService.getMetrics();
    res.json(metrics);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
