import type { TranslationSettings, FinishedImage } from '@/types';

const SETTINGS_KEY = 'manga-translator-settings';
const FINISHED_IMAGES_KEY = 'manga-translator-finished-images';

export const loadSettings = (): Partial<TranslationSettings> => {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch (error) {
    console.warn('Failed to load settings from localStorage:', error);
    return {};
  }
};

export const saveSettings = (settings: TranslationSettings): void => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.warn('Failed to save settings to localStorage:', error);
  }
};

export const loadFinishedImages = (): FinishedImage[] => {
  try {
    // Clear previously saved corrupted data (Blob cannot be serialized to JSON)
    localStorage.removeItem(FINISHED_IMAGES_KEY);
  } catch (error) {
    // Ignore
  }
  return [];
};

export const saveFinishedImages = (images: FinishedImage[]): void => {
  // Do not save images to localStorage to prevent QuotaExceededError and Blob serialization issues
};

export const addFinishedImage = (image: FinishedImage): void => {
  // Do nothing
}; 