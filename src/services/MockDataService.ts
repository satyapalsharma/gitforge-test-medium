import { ChartDataset, ChartDataPoint } from '../types';

export class MockDataService {
  private datasets: Map<string, ChartDataset> = new Map();

  constructor() {
    // Pre-populate one mock dataset
    const salesDataPoints: ChartDataPoint[] = [
      { label: 'January', value: 12000, category: 'Sales' },
      { label: 'February', value: 15000, category: 'Sales' },
      { label: 'March', value: 18000, category: 'Sales' },
      { label: 'April', value: 22000, category: 'Sales' },
      { label: 'May', value: 25000, category: 'Sales' },
      { label: 'June', value: 30000, category: 'Sales' },
      { label: 'July', value: 28000, category: 'Sales' },
      { label: 'August', value: 32000, category: 'Sales' },
      { label: 'September', value: 29000, category: 'Sales' },
      { label: 'October', value: 35000, category: 'Sales' },
      { label: 'November', value: 40000, category: 'Sales' },
      { label: 'December', value: 45000, category: 'Sales' },
    ];

    const salesDataset: ChartDataset = {
      id: 'sales-monthly',
      title: 'Monthly Sales (2024)',
      type: 'bar',
      dataPoints: salesDataPoints,
    };

    this.datasets.set('sales-monthly', salesDataset);
  }

  async getDataset(datasetId: string): Promise<ChartDataset | null> {
    // Simulate async delay
    return new Promise((resolve) => {
      setTimeout(() => {
        const dataset = this.datasets.get(datasetId) ?? null;
        resolve(dataset);
      }, 100);
    });
  }
}
