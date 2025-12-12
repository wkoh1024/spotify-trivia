import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Button } from '../component/button/button';
import { ConfigService } from '../services/config.service';
import { SoundService } from '../services/sound.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [Button, RouterLink],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage implements OnInit {
  user: any = null;
  clientId = '675cd4c286ee4a02a97b4cc6c3fcc6d5';
  redirectUri = 'http://127.0.0.1:4200/';
  accessToken: string | null = null;
  private codeVerifier: string = '';
  
  constructor(
    private router: Router,
    private configService: ConfigService,
    private soundService: SoundService
  ) {}
  
  async ngOnInit() {

    if (typeof window === 'undefined') {
      return;
    }
    const savedToken = localStorage.getItem('spotify_access_token');
    if (savedToken) {
      this.accessToken = savedToken;
      await this.getUserProfile();
    }

    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    
    if (code) {
      await this.exchangeCodeForToken(code);
    } else if (!savedToken) {
      await this.login();
    }
  }

  startGame(difficulty: 'easy' | 'medium' | 'hard'): void {
    console.log('starting game', difficulty);

    let numQuestions = 3;
    if (difficulty === 'medium') numQuestions = 5;
    if (difficulty === 'hard') numQuestions = 10;

    this.configService.updateConfig({ numQuestions });

    this.router.navigate(['/trivia']);
  }

  playClickSound(): void {
    this.soundService.playClick();
  }

  private generateCodeVerifier(): string {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return btoa(String.fromCharCode(...array))
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');
  }

  private async generateCodeChallenge(verifier: string): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(verifier);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return btoa(String.fromCharCode(...new Uint8Array(digest)))
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');
  }

  async login(): Promise<void> {
    this.codeVerifier = this.generateCodeVerifier();
    const codeChallenge = await this.generateCodeChallenge(this.codeVerifier);

    const scope = 'user-library-read user-read-private';
    const authUrl =
      `https://accounts.spotify.com/authorize?` +
      `response_type=code&` +
      `client_id=${this.clientId}&` +
      `scope=${encodeURIComponent(scope)}&` +
      `redirect_uri=${encodeURIComponent(this.redirectUri)}&` +
      `code_challenge_method=S256&` +
      `code_challenge=${codeChallenge}`;

    sessionStorage.setItem('codeVerifier', this.codeVerifier);
    window.location.href = authUrl;
  }

  private async exchangeCodeForToken(code: string): Promise<void> {
    const codeVerifier = sessionStorage.getItem('codeVerifier');
    if (!codeVerifier) {
      console.error('Code verifier not found');
      return;
    }

    try {
      const response = await fetch('https://accounts.spotify.com/api/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          grant_type: 'authorization_code',
          code: code,
          redirect_uri: this.redirectUri,
          client_id: this.clientId,
          code_verifier: codeVerifier,
        }),
      });

      const data = await response.json();
      if (data.access_token) {
        this.accessToken = data.access_token;
        localStorage.setItem('spotify_access_token', data.access_token);
        await this.getUserProfile();
        sessionStorage.removeItem('codeVerifier');
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    } catch (error) {
      console.error('Token exchange failed:', error);
    }
  }

  async getUserProfile(): Promise<void> {
    if (!this.accessToken) return;

    try {
      const response = await fetch('https://api.spotify.com/v1/me', {
        headers: {
          'Authorization': `Bearer ${this.accessToken}`
        }
      });

      if (response.ok) {
        this.user = await response.json();
        localStorage.setItem('spotify_user', JSON.stringify(this.user));
      }
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
    }
  }
}

