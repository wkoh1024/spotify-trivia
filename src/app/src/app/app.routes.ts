import { Routes } from '@angular/router';

import { HomePage } from './home-page/home-page';
import { GameConfigComponent } from './game-config/game-config.component';
import { TriviaGameComponent } from './trivia-game/trivia-game';
import { GameOver } from './game-over/game-over';
import { Leaderboard } from './leaderboard/leaderboard';

export const routes: Routes = [
  { path: '', component: HomePage },                // homepage
  { path: 'game-config', component: GameConfigComponent },

  { path: 'trivia', component: TriviaGameComponent },  // trivia screen
    { path: 'game-over', component: GameOver },  // game over
  { path: 'leaderboard', component: Leaderboard },     // leaderboard

  { path: '**', redirectTo: '' },  // fallback
];
