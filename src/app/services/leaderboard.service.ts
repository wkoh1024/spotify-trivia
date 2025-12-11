import { Injectable } from '@angular/core';
import { LeaderboardEntry } from '../models/leaderboard-entry';

@Injectable({ providedIn: 'root' })
export class LeaderboardService {
  private readonly STORAGE_KEY = 'trivia-leaderboard';

  private get hasLocalStorage(): boolean {
    return typeof window !== 'undefined' && !!window.localStorage;
  }

  getEntries(): LeaderboardEntry[] {
    if (!this.hasLocalStorage) return [];

    const raw = window.localStorage.getItem(this.STORAGE_KEY);
    if (!raw) return [];

    try {
      const parsed = JSON.parse(raw) as LeaderboardEntry[];
      // sort high score->low score
      return parsed.sort((a, b) => b.score - a.score);
    } catch {
      return [];
    }
  }

  addEntry(entry: LeaderboardEntry): void {
    if (!this.hasLocalStorage) return;

    const entries = this.getEntries();
    entries.push(entry);

    const sortedTop10 = entries
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    window.localStorage.setItem(this.STORAGE_KEY, JSON.stringify(sortedTop10));
  }

  clear(): void {
    if (!this.hasLocalStorage) return;
    window.localStorage.removeItem(this.STORAGE_KEY);
  }
}
