import { Injectable } from '@angular/core';
import { GameMode } from './game-state.service';

export interface GameConfig {
  mode: GameMode;
  numQuestions: number;
  soundEnabled: boolean;
}

@Injectable({ providedIn: 'root' })
export class ConfigService {
    //change later
  private config: GameConfig = {
    mode: 'top-50',
    numQuestions: 10,
    soundEnabled: true,
  };

  getConfig(): GameConfig {
    return this.config;
  }

  // call this from the game-config component
  updateConfig(partial: Partial<GameConfig>): void {
    this.config = { ...this.config, ...partial };
  }
}
