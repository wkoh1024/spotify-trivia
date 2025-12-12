import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Question } from '../models/question';
import { GameStateService, GameMode } from '../services/game-state.service';
import { ConfigService } from '../services/config.service';
import { TriviaDataService } from '../services/trivia-data.service';
import { SoundService } from '../services/sound.service';

@Component({
  selector: 'app-trivia-game',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trivia-game.html',
  styleUrl: './trivia-game.css',
})
export class TriviaGameComponent implements OnInit {
  questions: Question[] = [];
  currentIndex = 0;
  score = 0;

  answered = false;
  selectedIndex: number | null = null;
  isCorrect: boolean | null = null;

  mode: GameMode = 'top-50';

  constructor(
    private router: Router,
    private gameState: GameStateService,
    private configService: ConfigService,
    private triviaData: TriviaDataService,
    private soundService: SoundService
  ) {}

  ngOnInit(): void {
    // Get config, with safe defaults
    const config = this.configService.getConfig
      ? this.configService.getConfig()
      : null;

    this.mode = (config?.mode ?? 'top-50') as GameMode;
    const desiredCount = config?.numQuestions ?? 3;

    // Get questions synchronously
    const allQuestions = this.triviaData.getQuestions(this.mode);

    const count =
      desiredCount > 0 && desiredCount <= allQuestions.length
        ? desiredCount
        : allQuestions.length;

    this.questions = allQuestions.slice(0, count);

    console.log('Loaded questions (sync):', this.questions);
  }

  get currentQuestion(): Question {
    return this.questions[this.currentIndex];
  }

  selectAnswer(index: number): void {
    if (this.answered) return;

    this.soundService.playClick();
    this.selectedIndex = index;
    this.answered = true;
    this.isCorrect = index === this.currentQuestion.correctIndex;

    if (this.isCorrect) {
      this.score += 1;
    }
  }

  nextQuestion(): void {
    this.soundService.playClick();
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex++;
      this.answered = false;
      this.selectedIndex = null;
      this.isCorrect = null;
    } else {
      this.gameState.lastResult = {
        score: this.score,
        mode: this.mode,
      };
      this.router.navigate(['/game-over']);
    }
  }
}
