export interface LeaderboardEntry {
  name: string;
  score: number;
  mode: string;   //'top-50' or 'liked-songs'
  date: string;   // ISO string
}
