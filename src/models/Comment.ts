import { IComment } from '../types';

export class Comment implements IComment {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(data: IComment) {
    this.id = data.id;
    this.postId = data.postId;
    this.authorId = data.authorId;
    this.content = data.content;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }

  static validate(data: Partial<IComment>): string[] {
    const errors: string[] = [];
    if (!data.content || data.content.trim().length === 0) {
      errors.push('Comment content is required');
    }
    return errors;
  }
}
