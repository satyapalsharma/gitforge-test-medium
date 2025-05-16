import UserProfile, { UserProfileDocument } from '../models/UserProfile';
import UserSettings, { UserSettingsDocument } from '../models/UserSettings';

// Public types for update payloads
export interface ProfileUpdates {
  displayName?: string;
  bio?: string;
  avatarUrl?: string;
  phone?: string;
  location?: string;
  website?: string;
}

export interface SettingsUpdates {
  emailNotifications?: boolean;
  pushNotifications?: boolean;
  smsNotifications?: boolean;
  theme?: string;
  language?: string;
  timezone?: string;
  twoFactorEnabled?: boolean;
}

// Custom error for resource-not-found cases
export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

/**
 * Retrieves user profile by userId.
 * Returns null if the profile does not exist.
 */
export async function getProfile(userId: string): Promise<UserProfileDocument | null> {
  const profile = await UserProfile.findOne({ userId }).exec();
  return profile;
}

/**
 * Updates allowed user‑profile fields.
 * Throws NotFoundError if the profile is not found.
 */
export async function updateProfile(
  userId: string,
  updates: Partial<ProfileUpdates>
): Promise<UserProfileDocument> {
  const allowedFields: (keyof ProfileUpdates)[] = [
    'displayName',
    'bio',
    'avatarUrl',
    'phone',
    'location',
    'website',
  ];

  const updateData: Record<string, unknown> = {};
  for (const field of allowedFields) {
    if (updates[field] !== undefined) {
      updateData[field] = updates[field];
    }
  }

  const profile = await UserProfile.findOneAndUpdate(
    { userId },
    { $set: updateData },
    { new: true }
  ).exec();

  if (!profile) {
    throw new NotFoundError(`User profile not found for userId: ${userId}`);
  }

  return profile;
}

/**
 * Retrieves user settings by userId.
 * Returns null if the settings document does not exist.
 */
export async function getSettings(userId: string): Promise<UserSettingsDocument | null> {
  const settings = await UserSettings.findOne({ userId }).exec();
  return settings;
}

/**
 * Updates allowed user‑settings fields.
 * Throws NotFoundError if the settings document is not found.
 */
export async function updateSettings(
  userId: string,
  updates: Partial<SettingsUpdates>
): Promise<UserSettingsDocument> {
  const allowedFields: (keyof SettingsUpdates)[] = [
    'emailNotifications',
    'pushNotifications',
    'smsNotifications',
    'theme',
    'language',
    'timezone',
    'twoFactorEnabled',
  ];

  const updateData: Record<string, unknown> = {};
  for (const field of allowedFields) {
    if (updates[field] !== undefined) {
      updateData[field] = updates[field];
    }
  }

  const settings = await UserSettings.findOneAndUpdate(
    { userId },
    { $set: updateData },
    { new: true }
  ).exec();

  if (!settings) {
    throw new NotFoundError(`User settings not found for userId: ${userId}`);
  }

  return settings;
}

/**
 * Deletes the profile and settings documents for the given user.
 */
export async function deleteAccount(userId: string): Promise<void> {
  await Promise.all([
    UserProfile.deleteOne({ userId }).exec(),
    UserSettings.deleteOne({ userId }).exec(),
  ]);
}
