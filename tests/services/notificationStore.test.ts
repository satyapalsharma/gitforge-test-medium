import { jest } from '@jest/globals';

let addNotification: Function;
let getNotifications: Function;
let markAsRead: Function;
let notificationEmitter: any;

beforeEach(() => {
  jest.resetModules();
  jest.doMock('../../src/services/notificationEmitter', () => ({
    on: jest.fn(),
    off: jest.fn(),
    emit: jest.fn(),
  }));
  const store = require('../../src/services/notificationStore');
  addNotification = store.addNotification;
  getNotifications = store.getNotifications;
  markAsRead = store.markAsRead;
  notificationEmitter = require('../../src/services/notificationEmitter');
});

describe('notificationStore', () => {
  test('addNotification stores a notification and getNotifications returns it', () => {
    const notification = {
      id: '1',
      message: 'Test message',
      type: 'info',
      timestamp: 123456,
      read: false,
    };
    addNotification(notification);
    const notifications = getNotifications();
    expect(notifications).toHaveLength(1);
    expect(notifications[0]).toEqual(notification);
  });

  test('markAsRead sets the read flag to true', () => {
    const notification = {
      id: '2',
      message: 'Another',
      type: 'warning',
      timestamp: 654321,
      read: false,
    };
    addNotification(notification);
    markAsRead('2');
    const notifications = getNotifications();
    const found = notifications.find((n: any) => n.id === '2');
    expect(found).toBeDefined();
    expect(found!.read).toBe(true);
  });

  test('addNotification emits a notification event', () => {
    const notification = {
      id: '3',
      message: 'Event test',
      type: 'info',
      timestamp: 111,
      read: false,
    };
    addNotification(notification);
    expect(notificationEmitter.emit).toHaveBeenCalledWith('notification', notification);
  });
});
