import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConfigService } from '../services/config.service';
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

  constructor(private configService: ConfigService, private soundService: SoundService) {}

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
    console.log(this.configService.getConfig());
  }

  playClickSound() {
    this.soundService.playClick();
  }

  async getUserSavedSongs(): Promise<any[]> {
    this.accessToken = localStorage.getItem('spotify_access_token');
    this.configService.updateConfig({ mode: 'liked-songs' });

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
        const errorData = await response.json();
        return [];
      }
      const data = await response.json();
      localStorage.setItem('game_songs', JSON.stringify(data.items || []));

      return data.items || [];
    } catch (error) {
      return [];
    }
  }

  async getUSATop50(): Promise<any[]> {
    try {
      this.accessToken = localStorage.getItem('spotify_access_token');
      this.configService.updateConfig({ mode: 'top-50' });

      if (!this.accessToken) {
        return [];
      }

      const url = `https://api.spotify.com/v1/search?q=${encodeURIComponent(
        'genre:pop year:2025'
      )}&type=track&market=US&limit=50`;

      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        const tracks = data.tracks?.items || [];
        const formattedTracks = tracks.map((track: any) => ({ track }));

        localStorage.setItem('game_songs', JSON.stringify(formattedTracks));

        return formattedTracks;
      }
      return [];
    } catch (error) {
      return [];
    }
  }
}
