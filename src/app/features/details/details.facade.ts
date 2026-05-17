import { Injectable, inject, signal } from '@angular/core';
import { MovieService } from '../../core/services/movie.service';
import { MovieDetails } from '../../models/movie.model';
import { finalize } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DetailsFacade {
  private readonly movieService = inject(MovieService);
  private readonly cache = new Map<string, MovieDetails>();

  readonly movie = signal<MovieDetails | null>(null);
  readonly isLoading = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  loadMovie(id: string): void {
    if (this.cache.has(id)) {
      this.movie.set(this.cache.get(id)!);
      this.error.set(null);
      return;
    }

    this.isLoading.set(true);
    this.error.set(null);
    this.movie.set(null);

    this.movieService.getMovieDetails(id)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (movie) => {
          this.cache.set(id, movie);
          this.movie.set(movie);
        },
        error: (err: string) => {
          this.error.set(err);
        }
      });
  }

  clearState(): void {
    this.movie.set(null);
    this.error.set(null);
    this.isLoading.set(false);
  }
}