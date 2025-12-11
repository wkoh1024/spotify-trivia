import { Routes } from '@angular/router';
import { GameConfigComponent } from './game-config/game-config.component';
import { HomePage } from './home-page/home-page';

export const routes: Routes = [
    { path: '', component: HomePage },
    { path: 'game-config', component: GameConfigComponent }
];
