import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Button } from '../component/button/button';
import { ConfigService } from '../services/config.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [Button],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  constructor(
    private router: Router,
    private configService: ConfigService
  ) {}

  startGame(difficulty: 'easy' | 'medium' | 'hard'): void {
    console.log('starting game', difficulty);

    let numQuestions = 3;
    if (difficulty === 'medium') numQuestions = 5;
    if (difficulty === 'hard') numQuestions = 10;

    this.configService.updateConfig({ numQuestions });

    this.router.navigate(['/trivia']);
  }

}

