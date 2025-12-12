import { Injectable } from '@angular/core';
import { ConfigService } from './config.service';

@Injectable({ providedIn: 'root' })
export class SoundService {
  private clickAudio: HTMLAudioElement;

  constructor(private configService: ConfigService) {
    this.clickAudio = new Audio();
    this.clickAudio.src = 'bong_001.ogg';
    this.clickAudio.volume = 0.3;
  }

  playClick() {
    if (this.configService.getConfig().soundEnabled) {
      this.clickAudio.currentTime = 0;
      this.clickAudio.play().catch((error) => {
        console.error('Audio play failed:', error);
      });
    }
  }
}