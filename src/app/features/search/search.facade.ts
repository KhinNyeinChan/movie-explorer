import { Injectable, inject, signal } from '@angular/core';
import { MovieService } from '../../core/services/movie.service';
import { Movie } from '../../models/movie.model';
import { finalize } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SearchFacade {
  private readonly movieService = inject(MovieService);
  private readonly cache = new Map<string, Movie[]>();

  readonly movies = signal<Movie[]>([]);
  readonly isLoading = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  search(query: string, year?: string, minRating?: number): void {
    if (!query) {
      this.movies.set([]);
      this.error.set(null);
      return;
    }

    const cacheKey = `${query}_${year || ''}_${minRating || ''}`;
    if (this.cache.has(cacheKey)) {
      this.movies.set(this.cache.get(cacheKey)!);
      this.error.set(null);
      return;
    }

    this.isLoading.set(true);
    this.error.set(null);

    this.movieService.searchMovies(query, year, minRating)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (response) => {
          let results = response.results;

          // Client-side filtering for Mock data support
          if (year) {
            results = results.filter(m => m.release_date?.startsWith(year));
          }

          if (minRating && minRating > 0) {
            results = results.filter(m => m.vote_average >= minRating);
          }

          this.cache.set(cacheKey, results);
          this.movies.set(results);
        },
        error: (err: string) => {
          this.error.set(err);
          this.movies.set([]);
        }
      });
  }
}