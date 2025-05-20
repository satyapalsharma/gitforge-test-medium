// src/views/chartView.ts
// Helper function that builds an HTML page with a Chart.js chart embedded inline.

import { ChartDataset } from '../types';

export function buildChartHtml(dataset: ChartDataset): string {
  const { dataPoints, type, title } = dataset;

  // Serialize the dataset as JSON for embedding in a script tag.
  const datasetJson = JSON.stringify(dataset);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <style>
    body { font-family: sans-serif; margin: 2rem; }
    canvas { max-width: 800px; max-height: 600px; }
  </style>
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  <canvas id="myChart"></canvas>

  <script id="dataset-data" type="application/json">
    ${datasetJson}
  </script>

  <script>
    (function() {
      const raw = document.getElementById('dataset-data').textContent;
      const dataset = JSON.parse(raw);
      const ctx = document.getElementById('myChart').getContext('2d');

      new Chart(ctx, {
        type: dataset.type,
        data: {
          labels: dataset.dataPoints.map(p => p.label),
          datasets: [{
            label: dataset.title,
            data: dataset.dataPoints.map(p => p.value),
            backgroundColor: 'rgba(54, 162, 235, 0.5)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: true }
          }
        }
      });
    })();
  </script>
</body>
</html>`;
}

/**
 * Simple helper to escape HTML special characters (prevents XSS in the title).
 */
function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
