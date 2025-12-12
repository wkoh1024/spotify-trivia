import { Injectable } from '@angular/core';
import { Question } from '../models/question';
import { GameMode } from './game-state.service';
import { SpotifyService, SpotifyMode } from './spotify.service';
import { Track } from '../models/track';

@Injectable({ providedIn: 'root' })
export class TriviaDataService {
  constructor(private spotify: SpotifyService) {}

  getQuestions(mode: GameMode, desiredCount: number): Question[] {
    const spotifyMode = (mode ?? 'top-50') as SpotifyMode;

    const tracks: Track[] = this.spotify.getTracksForMode(spotifyMode);
    console.log('Tracks from SpotifyService for mode', spotifyMode, tracks);

    const fromTracks = this.buildArtistQuestionsFromTracks(
      tracks,
      desiredCount
    );

    if (fromTracks.length > 0) {
      return fromTracks;
    }

    console.warn('No usable tracks; falling back to mock questions.');
    return this.getMockQuestions(mode, desiredCount);
  }

  private buildArtistQuestionsFromTracks(
    tracks: Track[],
    desiredCount: number
  ): Question[] {
    if (!tracks || tracks.length === 0) return [];

    const usable = tracks.filter((t) => t.name && t.artistName);
    if (usable.length < 4) {
      // Need at least 4 distinct artists to make 4-option questions
      return [];
    }

    const shuffled = this.shuffle([...usable]);

    const maxQuestions = Math.min(
      desiredCount > 0 ? desiredCount : 3,
      shuffled.length
    );

    const questions: Question[] = [];

    for (let i = 0; i < maxQuestions; i++) {
      const correctTrack = shuffled[i];

      const wrongArtists: string[] = [];
      const used = new Set<string>([correctTrack.artistName]);

      // Build a pool of other artist names as distractors
      let safety = 0;
      while (wrongArtists.length < 3 && safety < 1000) {
        safety++;
        const randIndex = Math.floor(Math.random() * shuffled.length);
        const candidate = shuffled[randIndex].artistName;

        if (candidate && !used.has(candidate)) {
          used.add(candidate);
          wrongArtists.push(candidate);
        }
      }

      if (wrongArtists.length < 3) {
        // Not enough distinct artists; skip 
        continue;
      }

      const options = this.shuffle([
        correctTrack.artistName,
        ...wrongArtists,
      ]);

      const correctIndex = options.indexOf(correctTrack.artistName);

      questions.push({
        prompt: `Who is the artist of "${correctTrack.name}"?`,
        options,
        correctIndex,
      });
    }

    return questions;
  }

  private shuffle<T>(arr: T[]): T[] {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
//fallback
  private getMockQuestions(mode: GameMode, desiredCount: number): Question[] {
    let base: Question[];

    if (mode === 'top-50') {
      base = [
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
    } else {
      base = [
        {
          prompt:
            'Liked Songs: Pretend this track is in YOUR liked list. Which one?',
          options: [
            'Random Track 1',
            'Random Track 2',
            'Random Track 3',
            'Random Track 4',
          ],
          correctIndex: 1,
        },
        {
          prompt: 'Liked Songs: Which artist do you "like" here?',
          options: ['Artist A', 'Artist B', 'Artist C', 'Artist D'],
          correctIndex: 2,
        },
      ];
    }

    const count = Math.min(
      desiredCount && desiredCount > 0 ? desiredCount : base.length,
      base.length
    );
    return base.slice(0, count);
  }
}
