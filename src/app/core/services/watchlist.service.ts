import { Injectable, signal, computed, effect, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Movie } from '../../models/movie.model';

@Injectable({
  providedIn: 'root'
})
export class WatchlistService {
  private readonly STORAGE_KEY = 'movie_watchlist';
  private readonly platformId = inject(PLATFORM_ID);
  
  // 1. Manage localized state using an Angular signal
  private readonly watchlistState = signal<Movie[]>(this.loadInitialState());

  // 3. Expose read-only watchlist signal and a watchlistCount using computed()
  readonly watchlist = this.watchlistState.asReadonly();
  readonly watchlistCount = computed(() => this.watchlistState().length);

  constructor() {
    // 5. Synchronize the updated list back to localStorage on every change
    effect(() => {
      const state = this.watchlistState();
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(state));
      }
    });
  }

  // 2. Load the initial array from localStorage under a single key
  private loadInitialState(): Movie[] {
    if (isPlatformBrowser(this.platformId)) {
      try {
        const data = localStorage.getItem(this.STORAGE_KEY);
        return data ? JSON.parse(data) : [];
      } catch (error) {
        console.error('Failed to load watchlist from localStorage', error);
        return [];
      }
    }
    return [];
  }

  // 4. Implement methods for state management
  addToWatchlist(movie: Movie): void {
    if (!this.isInWatchlist(movie.id)) {
      this.watchlistState.update(list => [...list, movie]);
    }
  }

  removeFromWatchlist(movieId: number): void {
    this.watchlistState.update(list => list.filter(m => m.id !== movieId));
  }

  isInWatchlist(movieId: number): boolean {
    return this.watchlistState().some(m => m.id === movieId);
  }
}