import { Router, Request, Response } from 'express';
import { searchItems, SearchQuery } from './searchService.js';

const router = Router();

router.get('/api/items', async (req: Request, res: Response) => {
  try {
    const q = req.query.q as string | undefined;
    const category = req.query.category as string | undefined;
    const minPrice = req.query.minPrice ? Number(req.query.minPrice) : undefined;
    const maxPrice = req.query.maxPrice ? Number(req.query.maxPrice) : undefined;
    const sortField = (req.query.sortField as string) || 'createdAt';
    const sortOrder = (req.query.sortOrder as string) || 'desc';
    const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
    const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 10;

    const query: SearchQuery = {
      searchTerm: q,
      category,
      minPrice,
      maxPrice,
      sortField,
      sortOrder,
      page,
      limit,
    };

    const result = await searchItems(query);
    res.json({
      success: true,
      data: {
        items: result.items,
        total: result.total,
        page,
        limit,
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message || 'Internal server error',
    });
  }
});

export default router;
