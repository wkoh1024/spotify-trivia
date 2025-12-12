import { Component, Input } from '@angular/core';
import { SoundService } from '../../services/sound.service';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
  @Input() difficultyLevel: string = '';
  @Input() cssClass: string = '';
  @Input() buttonText: string = '';

  constructor(private soundService: SoundService) {}

  playClickSound() {
    this.soundService.playClick();
  }
}
