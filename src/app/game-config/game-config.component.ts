import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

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

  constructor() {}

  ngOnInit(): void {
    const userData = localStorage.getItem('spotify_user');
    if (userData) {
      this.user = JSON.parse(userData);
    }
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
        const errorData = await response.json();
        return [];
      }

      const data = await response.json();
      console.log('Saved songs data:', data);
      console.log('Number of saved songs:', data.items?.length || 0);

      localStorage.setItem('game_songs', JSON.stringify(data.items || []));

      return data.items || [];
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

        localStorage.setItem('game_songs', JSON.stringify(formattedTracks));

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

}
