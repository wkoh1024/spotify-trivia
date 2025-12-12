import { Injectable } from '@angular/core';
import { Track } from '../models/track';

export type SpotifyMode = 'top-50' | 'liked-songs';

@Injectable({
  providedIn: 'root',
})
export class SpotifyService {
  // localStorage keys for each mode
  private readonly STORAGE_KEYS: Record<SpotifyMode, string> = {
    'top-50': 'game_songs_top50',
    'liked-songs': 'game_songs_liked',
  };

  saveRawItemsForMode(mode: SpotifyMode, items: any[] | null | undefined): void {
    const key = this.STORAGE_KEYS[mode];

    try {
      const payload = JSON.stringify(items ?? []);
      localStorage.setItem(key, payload);
      console.log(`SpotifyService: saved ${items?.length ?? 0} items for mode '${mode}'`);
    } catch (err) {
      console.error('SpotifyService: failed to save items for mode', mode, err);
    }
  }
  getTracksForMode(mode: SpotifyMode): Track[] {
    const key = this.STORAGE_KEYS[mode];
    const raw = localStorage.getItem(key);

    if (!raw) {
      console.warn(`SpotifyService: no stored songs found for mode '${mode}'`);
      return [];
    }

    try {
      const items: any[] = JSON.parse(raw);

      // for Top 50 we stored { track }, for liked songs Spotify returns { added_at, track }
      // in both cases we want item.track, but if it's just a raw track, fall back to item
      const spotifyTracks = items
        .map((item: any) => item?.track ?? item)
        .filter((t: any) => !!t);

      const mapped: Track[] = spotifyTracks.map((t: any): Track => ({
        id: t.id,
        name: t.name,
        artistName:
          (t.artists || [])
            .map((a: any) => a.name)
            .join(', ') || 'Unknown artist',
      }));

      console.log(
        `SpotifyService: loaded ${mapped.length} tracks for mode '${mode}'`
      );

      return mapped;
    } catch (err) {
      console.error('SpotifyService: failed to parse songs for mode', mode, err);
      return [];
    }
  }
}

