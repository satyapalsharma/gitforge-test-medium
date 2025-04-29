import type { Item } from './Item.js';

export const items: Item[] = [
  {
    id: 1,
    name: 'Sample Item 1',
    description: 'First sample item',
    createdAt: new Date('2024-01-01T10:00:00Z'),
  },
  {
    id: 2,
    name: 'Sample Item 2',
    description: 'Second sample item',
    createdAt: new Date('2024-01-15T14:30:00Z'),
  },
];

let idCounter: number = items.length + 1;

export function getNextId(): number {
  const id = idCounter;
  idCounter += 1;
  return id;
}
