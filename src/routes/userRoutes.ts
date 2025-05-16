import { Router, Request, Response, NextFunction } from 'express';
import {
  getProfile,
  updateProfile,
  getSettings,
  updateSettings,
  deleteAccount,
  NotFoundError,
  ProfileUpdates,
  SettingsUpdates,
} from '../services/userService';

const router = Router();

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Returns an error message if the body contains keys not in allowedFields. */
function validateAllowedFields(
  body: Record<string, unknown>,
  allowedFields: string[],
): string | null {
  const keys = Object.keys(body);
  const invalid = keys.filter((k) => !allowedFields.includes(k));
  if (invalid.length > 0) {
    return `Unexpected fields: ${invalid.join(', ')}`;
  }
  return null;
}

const ALLOWED_THEMES = ['light', 'dark', 'system'];

/** Returns an error message if any settings field has an invalid type/value. */
function validateSettingsTypes(body: Record<string, unknown>): string | null {
  for (const [key, value] of Object.entries(body)) {
    switch (key) {
      case 'emailNotifications':
      case 'pushNotifications':
      case 'smsNotifications':
      case 'twoFactorEnabled':
        if (typeof value !== 'boolean') {
          return `${key} must be a boolean`;
        }
        break;
      case 'theme':
        if (typeof value !== 'string' || !ALLOWED_THEMES.includes(value as string)) {
          return `theme must be one of: ${ALLOWED_THEMES.join(', ')}`;
        }
        break;
      case 'language':
      case 'timezone':
        if (typeof value !== 'string') {
          return `${key} must be a string`;
        }
        break;
      // no default – allowed fields have already been checked elsewhere
    }
  }
  return null;
}

// ---------------------------------------------------------------------------
// Routes (mounted under /api/v1/users)
// ---------------------------------------------------------------------------

/** GET /:userId/profile */
router.get('/:userId/profile', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId } = req.params;
    const profile = await getProfile(userId);
    if (!profile) {
      res.status(404).json({ error: `Profile not found for userId: ${userId}` });
      return;
    }
    res.status(200).json(profile);
  } catch (err) {
    next(err);
  }
});

/** PATCH /:userId/profile */
router.patch('/:userId/profile', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId } = req.params;
    const body: Record<string, unknown> = req.body;

    const allowedFields: (keyof ProfileUpdates)[] = [
      'displayName',
      'bio',
      'avatarUrl',
      'phone',
      'location',
      'website',
    ];

    const validationError = validateAllowedFields(body, allowedFields);
    if (validationError) {
      res.status(400).json({ error: validationError });
      return;
    }

    const updates: Partial<ProfileUpdates> = {};
    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updates[field] = body[field] as string;
      }
    }

    const updatedProfile = await updateProfile(userId, updates);
    res.status(200).json(updatedProfile);
  } catch (err) {
    if (err instanceof NotFoundError) {
      res.status(404).json({ error: err.message });
      return;
    }
    next(err);
  }
});

/** GET /:userId/settings */
router.get('/:userId/settings', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId } = req.params;
    const settings = await getSettings(userId);
    if (!settings) {
      res.status(404).json({ error: `Settings not found for userId: ${userId}` });
      return;
    }
    res.status(200).json(settings);
  } catch (err) {
    next(err);
  }
});

/** PATCH /:userId/settings */
router.patch('/:userId/settings', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId } = req.params;
    const body: Record<string, unknown> = req.body;

    const allowedFields: (keyof SettingsUpdates)[] = [
      'emailNotifications',
      'pushNotifications',
      'smsNotifications',
      'theme',
      'language',
      'timezone',
      'twoFactorEnabled',
    ];

    const fieldError = validateAllowedFields(body, allowedFields);
    if (fieldError) {
      res.status(400).json({ error: fieldError });
      return;
    }

    const typeError = validateSettingsTypes(body);
    if (typeError) {
      res.status(400).json({ error: typeError });
      return;
    }

    const updates: Partial<SettingsUpdates> = {};
    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        (updates as Record<string, unknown>)[field] = body[field];
      }
    }

    const updatedSettings = await updateSettings(userId, updates);
    res.status(200).json(updatedSettings);
  } catch (err) {
    if (err instanceof NotFoundError) {
      res.status(404).json({ error: err.message });
      return;
    }
    next(err);
  }
});

/** DELETE /:userId/account */
router.delete('/:userId/account', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId } = req.params;
    await deleteAccount(userId);
    res.status(200).json({ message: 'Account deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
