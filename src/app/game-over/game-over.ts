import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GameStateService } from '../services/game-state.service';
import { LeaderboardService } from '../services/leaderboard.service';
import { LeaderboardEntry } from '../models/leaderboard-entry';
import { SoundService } from '../services/sound.service';

@Component({
  selector: 'app-game-over',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './game-over.html',
  styleUrl: './game-over.css',
})
export class GameOver {
  playerName = '';

  constructor(
    private gameState: GameStateService,
    private leaderboardService: LeaderboardService,
    private router: Router,
    private soundService: SoundService
  ) {}

  get score(): number {
    return this.gameState.lastResult?.score ?? 0;
  }

  get mode(): string {
    return this.gameState.lastResult?.mode ?? 'top-50';
  }

  saveScore(): void {
    this.soundService.playClick();
    const entry: LeaderboardEntry = {
      name: this.playerName || 'Anonymous',
      score: this.score,
      date: new Date().toISOString(),
      mode: this.mode as any, // cast in case LeaderboardEntry.mode is GameMode
    };

    this.leaderboardService.addEntry(entry);
    this.router.navigate(['/leaderboard']);
  }

  playAgain(): void {
    this.soundService.playClick();
    this.router.navigate(['/']);
  }
}
