import { Item, SearchQuery } from './types';
import { items } from './data';

/**
 * Searches and filters items based on the provided query.
 *
 * @param query - Search parameters including search term, filters, sort options, and pagination.
 * @returns An object containing the filtered, sorted, and paginated array of items,
 *          the total number of matching items, the current page, and the limit per page.
 */
export function searchItems(query: SearchQuery): {
  items: Item[];
  total: number;
  page: number;
  limit: number;
} {
  const pageNum = query.page ?? 1;
  const limitNum = query.limit ?? 10;

  // Start with a shallow copy of all items
  let filtered = [...items];

  // Filter by search term (case‑insensitive match on title or description)
  if (query.searchTerm) {
    const term = query.searchTerm.toLowerCase();
    filtered = filtered.filter(
      (item) =>
        item.title.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term)
    );
  }

  // Apply category filter (exact match)
  if (query.category) {
    filtered = filtered.filter((item) => item.category === query.category);
  }

  // Apply price range filters (inclusive)
  if (query.minPrice !== undefined) {
    filtered = filtered.filter((item) => item.price >= query.minPrice!);
  }
  if (query.maxPrice !== undefined) {
    filtered = filtered.filter((item) => item.price <= query.maxPrice!);
  }

  // Sort by the given field and order (default: createdAt desc)
  const sortBy = query.sortBy ?? 'createdAt';
  const order = query.order ?? 'desc';
  filtered.sort((a, b) => {
    const aVal = (a as any)[sortBy];
    const bVal = (b as any)[sortBy];

    if (typeof aVal === 'string') {
      return order === 'asc'
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    }

    // Assume numeric (or Date‑comparable) values
    const cmp = Number(aVal) - Number(bVal);
    return order === 'asc' ? cmp : -cmp;
  });

  // Paginate
  const total = filtered.length;
  const startIndex = (pageNum - 1) * limitNum;
  const paginatedItems = filtered.slice(startIndex, startIndex + limitNum);

  return {
    items: paginatedItems,
    total,
    page: pageNum,
    limit: limitNum,
  };
}
