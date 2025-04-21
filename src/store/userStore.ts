import { User } from '../types/user';

export class UserStore {
  private users: User[] = [];

  create(user: Omit<User, 'id' | 'createdAt'>): User {
    const newUser: User = {
      id: this.generateId(),
      email: user.email,
      password: user.password,
      createdAt: new Date(),
    };
    this.users.push(newUser);
    return newUser;
  }

  findByEmail(email: string): User | undefined {
    return this.users.find((u) => u.email === email);
  }

  findById(id: string): User | undefined {
    return this.users.find((u) => u.id === id);
  }

  private generateId(): string {
    // Simple unique ID generation (not cryptographically secure)
    return Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
  }
}
