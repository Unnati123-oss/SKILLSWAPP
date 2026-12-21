import type { Conversation, User } from '@/data/mockData';

const STORAGE_KEYS = {
  bookmarks: 'skillswap-bookmarks',
  connections: 'skillswap-connections',
  conversations: 'skillswap-conversations',
  profile: 'skillswap-profile',
  communities: 'skillswap-communities',
  theme: 'skillswap-theme',
} as const;

function readValue<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeValue<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getBookmarks(): string[] {
  return readValue<string[]>(STORAGE_KEYS.bookmarks, []);
}

export function toggleBookmark(id: string): string[] {
  const current = getBookmarks();
  const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
  writeValue(STORAGE_KEYS.bookmarks, next);
  return next;
}

export function getConnections(): string[] {
  return readValue<string[]>(STORAGE_KEYS.connections, []);
}

export function toggleConnection(id: string): string[] {
  const current = getConnections();
  const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
  writeValue(STORAGE_KEYS.connections, next);
  return next;
}

export function getConversations(fallback: Conversation[]): Conversation[] {
  return readValue<Conversation[]>(STORAGE_KEYS.conversations, fallback);
}

export function saveConversations(conversations: Conversation[]): void {
  writeValue(STORAGE_KEYS.conversations, conversations);
}

export function getProfile(fallback: User): User {
  return readValue<User>(STORAGE_KEYS.profile, fallback);
}

export function saveProfile(profile: User): void {
  writeValue(STORAGE_KEYS.profile, profile);
}

export function getJoinedCommunities(fallback: string[]): string[] {
  return readValue<string[]>(STORAGE_KEYS.communities, fallback);
}

export function saveJoinedCommunities(ids: string[]): void {
  writeValue(STORAGE_KEYS.communities, ids);
}

export function getTheme(): 'light' | 'dark' {
  return readValue<'light' | 'dark'>(STORAGE_KEYS.theme, 'light');
}

export function saveTheme(theme: 'light' | 'dark'): void {
  writeValue(STORAGE_KEYS.theme, theme);
}


