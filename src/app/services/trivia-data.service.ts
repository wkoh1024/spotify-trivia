import { Injectable } from '@angular/core';
import { Question } from '../models/question';
import { GameMode } from './game-state.service';

@Injectable({ providedIn: 'root' })
export class TriviaDataService {
  //just return mock data synchronously.
  getQuestions(mode: GameMode): Question[] {
    if (mode === 'top-50') {
      return [
        {
          prompt: 'Top 50: Who is the artist of "Blinding Lights"?',
          options: ['The Weeknd', 'Drake', 'Taylor Swift', 'Bad Bunny'],
          correctIndex: 0,
        },
        {
          prompt: 'Top 50: "Shape of You" is by which artist?',
          options: ['Ed Sheeran', 'Post Malone', 'Rihanna', 'Kendrick Lamar'],
          correctIndex: 0,
        },
        {
          prompt: 'Top 50: Which of these is a real hit single?',
          options: ['Banana Dreams', 'Levitating', 'Blue Fire', 'Silent Party'],
          correctIndex: 1,
        },
      ];
    }

    // liked-songs mode (placeholder)
    return [
      {
        prompt: 'Liked Songs: Pretend this track is in YOUR liked list. Which one?',
        options: ['Random Track 1', 'Random Track 2', 'Random Track 3', 'Random Track 4'],
        correctIndex: 1,
      },
      {
        prompt: 'Liked Songs: Which artist do you "like" here?',
        options: ['Artist A', 'Artist B', 'Artist C', 'Artist D'],
        correctIndex: 2,
      },
    ];
  }
}
