import { ValidationError } from './errors';

export function validateOrThrow(errors: string[]): void {
  if (errors.length > 0) {
    throw new ValidationError(errors);
  }
}
