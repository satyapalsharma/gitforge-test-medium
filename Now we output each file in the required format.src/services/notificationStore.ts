import { Notification } from '../types/notification.js';
import { notificationEmitter } from './notificationEmitter.js';

const notifications: Notification[] = [];

export function addNotification(n: Notification): void {
  notifications.push(n);
  notificationEmitter.emitNotification(n);
}

export function getNotifications(): Notification[] {
  return notifications;
}

export function markAsRead(id: string): void {
  const notification = notifications.find(n => n.id === id);
  if (notification) {
    notification.read = true;
  }
}
