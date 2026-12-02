/**
 * ProfileStore — Lightweight, login-free learner profiles stored in localStorage.
 * Remembers each user's solved exercises and exact study position so they can
 * resume from where they left off.
 */

const PROFILES_KEY = 'chess_mastery_profiles_v1';
const ACTIVE_PROFILE_KEY = 'chess_mastery_active_profile_v1';
const LEGACY_SOLVED_KEY = 'chess_mastery_solved_v1';

export function normalizeProfileId(name) {
  return String(name || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

export function getInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export class ProfileStore {
  constructor(defaultPositionFactory) {
    this.defaultPositionFactory = defaultPositionFactory;
    this.profiles = this.loadAll();
    this.activeProfileId = this.loadActiveId();
    if (this.activeProfileId && !this.profiles[this.activeProfileId]) {
      this.activeProfileId = null;
    }
  }

  loadAll() {
    try {
      const raw = localStorage.getItem(PROFILES_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  saveAll() {
    try {
      localStorage.setItem(PROFILES_KEY, JSON.stringify(this.profiles));
    } catch {
      // ignore storage errors
    }
  }

  loadActiveId() {
    try {
      return localStorage.getItem(ACTIVE_PROFILE_KEY) || null;
    } catch {
      return null;
    }
  }

  saveActiveId(id) {
    this.activeProfileId = id;
    try {
      if (id) {
        localStorage.setItem(ACTIVE_PROFILE_KEY, id);
      } else {
        localStorage.removeItem(ACTIVE_PROFILE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }

  consumeLegacySolved() {
    try {
      const raw = localStorage.getItem(LEGACY_SOLVED_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      localStorage.removeItem(LEGACY_SOLVED_KEY);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  listProfiles() {
    return Object.values(this.profiles).sort((a, b) => {
      const ta = new Date(a.lastActiveAt || a.createdAt || 0).getTime();
      const tb = new Date(b.lastActiveAt || b.createdAt || 0).getTime();
      return tb - ta;
    });
  }

  getActiveProfile() {
    if (!this.activeProfileId) return null;
    return this.profiles[this.activeProfileId] || null;
  }

  createOrSelectProfile(rawName) {
    const cleanName = String(rawName || '').trim().replace(/\s+/g, ' ');
    const id = normalizeProfileId(cleanName);
    if (!id) return null;

    const now = new Date().toISOString();
    const existing = this.profiles[id];

    if (existing) {
      existing.name = cleanName;
      existing.lastActiveAt = now;
      this.saveAll();
      this.saveActiveId(id);
      return { profile: existing, isReturning: true };
    }

    // If this is the first profile ever created on this browser, migrate any legacy solved progress
    const isFirstProfile = Object.keys(this.profiles).length === 0;
    const migratedSolved = isFirstProfile ? this.consumeLegacySolved() : [];

    const profile = {
      id,
      name: cleanName,
      createdAt: now,
      lastActiveAt: now,
      solvedExercises: migratedSolved,
      lastPosition: this.defaultPositionFactory(),
    };

    this.profiles[id] = profile;
    this.saveAll();
    this.saveActiveId(id);
    return { profile, isReturning: false };
  }

  selectProfileById(id) {
    const existing = this.profiles[id];
    if (!existing) return null;
    existing.lastActiveAt = new Date().toISOString();
    this.saveAll();
    this.saveActiveId(id);
    return existing;
  }

  updateActiveProfile({ solvedExercises, lastPosition }) {
    const profile = this.getActiveProfile();
    if (!profile) return;
    if (solvedExercises) {
      profile.solvedExercises = Array.from(solvedExercises);
    }
    if (lastPosition) {
      profile.lastPosition = { ...lastPosition };
    }
    profile.lastActiveAt = new Date().toISOString();
    this.saveAll();
  }

  resetActiveProfile() {
    const profile = this.getActiveProfile();
    if (!profile) return;
    profile.solvedExercises = [];
    profile.lastPosition = this.defaultPositionFactory();
    profile.lastActiveAt = new Date().toISOString();
    this.saveAll();
  }

  deleteProfile(id) {
    if (!this.profiles[id]) return;
    delete this.profiles[id];
    if (this.activeProfileId === id) {
      this.saveActiveId(null);
    }
    this.saveAll();
  }
}
