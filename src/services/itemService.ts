import { items, getNextId } from '../dataStore.js';
import { Item } from '../Item.js';

export function getAllItems(): Item[] {
  return items;
}

export function getItemById(id: number): Item | undefined {
  return items.find((item) => item.id === id);
}

export function createItem(name: string, description: string): Item {
  const newItem: Item = {
    id: getNextId(),
    name,
    description,
    createdAt: new Date(),
  };
  items.push(newItem);
  return newItem;
}

export function updateItem(
  id: number,
  updates: { name?: string; description?: string }
): Item | null {
  const item = items.find((item) => item.id === id);
  if (!item) return null;
  if (updates.name !== undefined) item.name = updates.name;
  if (updates.description !== undefined) item.description = updates.description;
  return item;
}

export function deleteItem(id: number): Item | null {
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return null;
  const deleted = items.splice(index, 1)[0];
  return deleted;
}
