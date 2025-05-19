export interface Item {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  createdAt: Date;
}

export interface SearchFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
}

export interface SortOptions {
  field: 'title' | 'price' | 'createdAt';
  order: 'asc' | 'desc';
}

export interface SearchQuery {
  searchTerm?: string;
  filters?: SearchFilters;
  sort?: SortOptions;
  page?: number;
  limit?: number;
}

// --- Chart data types ---

export interface ChartDataPoint {
  label: string;
  value: number;
  category?: string;
}

export interface ChartDataset {
  id: string;
  title: string;
  type: 'line' | 'bar' | 'pie';
  dataPoints: ChartDataPoint[];
}
