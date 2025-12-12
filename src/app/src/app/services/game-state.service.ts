import { Injectable } from '@angular/core';

export type GameMode = 'top-50' | 'liked-songs';

export interface GameResult {
  score: number;
  mode: GameMode;
}

@Injectable({ providedIn: 'root' })
export class GameStateService {
  lastResult: GameResult | null = null;
}
