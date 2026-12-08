import { describe, it, expect } from 'vitest';
import { getInitialTheme, THEME_STORAGE_KEY } from './ThemeContext';

function createMemoryStorage(initial: Record<string, string> = {}) {
  return {
    getItem(key: string): string | null {
      return Object.prototype.hasOwnProperty.call(initial, key) ? initial[key] : null;
    },
  };
}

describe('getInitialTheme', () => {
  it('defaults to light mode on a first visit with no saved preference', () => {
    expect(getInitialTheme(createMemoryStorage())).toBe('light');
  });

  it('respects saved dark mode preference from a manual toggle', () => {
    expect(getInitialTheme(createMemoryStorage({ [THEME_STORAGE_KEY]: 'dark' }))).toBe('dark');
  });

  it('respects saved light mode preference from a manual toggle', () => {
    expect(getInitialTheme(createMemoryStorage({ [THEME_STORAGE_KEY]: 'light' }))).toBe('light');
  });

  it('falls back to light mode if storage value is invalid or unavailable', () => {
    expect(getInitialTheme(createMemoryStorage({ [THEME_STORAGE_KEY]: 'invalid' }))).toBe('light');
    expect(getInitialTheme(null)).toBe('light');
  });
});
