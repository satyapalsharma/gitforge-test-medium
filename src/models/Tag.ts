import { ITag } from '../types';

export class Tag implements ITag {
  id: string;
  name: string;
  slug: string;
  createdAt: Date;

  constructor(data: ITag) {
    this.id = data.id;
    this.name = data.name;
    this.slug = data.slug;
    this.createdAt = data.createdAt;
  }

  static validate(data: Partial<ITag>): string[] {
    const errors: string[] = [];
    if (!data.name || data.name.trim().length === 0) {
      errors.push('Tag name is required');
    }
    return errors;
  }
}
