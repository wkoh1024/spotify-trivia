import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LeaderboardService } from '../services/leaderboard.service';
import { LeaderboardEntry } from '../models/leaderboard-entry';
import { SoundService } from '../services/sound.service';

@Component({
  selector: 'app-leaderboard',
  standalone: true,
  imports: [CommonModule, DatePipe, RouterModule],       
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.css',
})
export class Leaderboard implements OnInit {
  entries: LeaderboardEntry[] = [];

  constructor(
    private leaderboardService: LeaderboardService,
    private soundService: SoundService
  ) {}

  ngOnInit(): void {
    this.entries = this.leaderboardService.getEntries();
  }

  clearLeaderboard(): void {
    this.soundService.playClick();
    this.leaderboardService.clear();
    this.entries = [];
  }

  playClickSound(): void {
    this.soundService.playClick();
  }
}
