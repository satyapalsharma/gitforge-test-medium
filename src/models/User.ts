import { IUser } from '../types';

export class User implements IUser {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  role: 'admin' | 'author' | 'reader';
  createdAt: Date;
  updatedAt: Date;

  constructor(data: IUser) {
    this.id = data.id;
    this.username = data.username;
    this.email = data.email;
    this.passwordHash = data.passwordHash;
    this.role = data.role;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }

  static validate(user: Partial<IUser>): string[] {
    const errors: string[] = [];
    if (!user.username || user.username.length < 3) {
      errors.push('Username must be at least 3 characters');
    }
    if (!user.email || !user.email.includes('@')) {
      errors.push('Invalid email');
    }
    return errors;
  }
}
