import { Injectable, signal, computed } from '@angular/core';
import { Movie } from './models/movie.model';

@Injectable({
  providedIn: 'root'
})
export class WatchlistService {
  // Store the list of movies in a signal
  private watchlist = signal<Movie[]>([]);

  // Expose a dynamic count signal
  watchlistCount = computed(() => this.watchlist().length);
}