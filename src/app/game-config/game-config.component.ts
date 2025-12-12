import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ConfigService } from '../services/config.service';
import { GameMode } from '../services/game-state.service';
import { SpotifyService } from '../services/spotify.service';
import { SoundService } from '../services/sound.service';

@Component({
  selector: 'app-game-config',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './game-config.component.html',
  styleUrls: ['./game-config.component.css'],
})
export class GameConfigComponent implements OnInit {
  accessToken: string | null = null;
  user: any = null;
  mode: GameMode = 'top-50';

  constructor(
    private configService: ConfigService,
    private spotify: SpotifyService,
    private router: Router,
    private soundService: SoundService
  ) {}

  ngOnInit(): void {
    const userData = localStorage.getItem('spotify_user');
    if (userData) {
      this.user = JSON.parse(userData);
    }
  }

  getSoundEnabled() {
    return this.configService.getConfig().soundEnabled;
  }

  toggleSoundEffects() {
    let isSoundEnabled = this.configService.getConfig().soundEnabled;
    this.configService.updateConfig({ soundEnabled: !isSoundEnabled });
    this.soundService.playClick();
    console.log(this.configService.getConfig());
  }

  playClickSound() {
    this.soundService.playClick();
  }

  async getUserSavedSongs(): Promise<any[]> {
    this.accessToken = localStorage.getItem('spotify_access_token');

    if (!this.accessToken) {
      return [];
    }

    try {
      const response = await fetch('https://api.spotify.com/v1/me/tracks?limit=50', {
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
        },
      });

      if (!response.ok) {
        return [];
      }

      const data = await response.json();
      console.log('Saved songs data:', data);
      console.log('Number of saved songs:', data.items?.length || 0);

      const items = data.items || [];

      this.spotify.saveRawItemsForMode('liked-songs', items);

      //update mode
      this.updateConfigMode('liked-songs');

      this.router.navigate(['/']);

      return items;
    } catch (error) {
      return [];
    }
  }

  async getUSATop50(): Promise<any[]> {
    try {
      this.accessToken = localStorage.getItem('spotify_access_token');

      if (!this.accessToken) {
        return [];
      }

      const url = `https://api.spotify.com/v1/search?q=${encodeURIComponent(
        'genre:pop year:2025'
      )}&type=track&market=US&limit=50`;
      console.log('Fetching URL:', url);

      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        const tracks = data.tracks?.items || [];
        const formattedTracks = tracks.map((track: any) => ({ track }));

        this.spotify.saveRawItemsForMode('top-50', formattedTracks);

        this.updateConfigMode('top-50');

        this.router.navigate(['/']);

        return formattedTracks;
      } else {
        try {
          const errorData = await response.json();
          console.log('Error details:', errorData);
        } catch {
          console.log('Could not parse error response');
        }
      }
      return [];
    } catch (error) {
      console.error('Failed to fetch USA Top 50:', error);
      return [];
    }
  }
  private updateConfigMode(mode: GameMode): void {
    this.mode = mode;

    const current = this.configService.getConfig() ?? {
      mode: 'top-50' as GameMode,
      numQuestions: 10,
      soundEnabled: true,
    };

    this.configService.updateConfig({
      ...current,
      mode,
    });

    console.log('Config mode set to', mode, 'full config:', this.configService.getConfig());
  }
}
