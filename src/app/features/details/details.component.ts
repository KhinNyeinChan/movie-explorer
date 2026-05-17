import { Component, ChangeDetectionStrategy, inject, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DetailsFacade } from './details.facade';
import { WatchlistService } from '../../core/services/watchlist.service';
import { MovieCardComponent } from '../../shared/components/movie-card.component';
import { Movie } from '../../models/movie.model';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule, MovieCardComponent],
  templateUrl: './details.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DetailsComponent {
  readonly facade = inject(DetailsFacade);
  readonly watchlistService = inject(WatchlistService);

  posterUrl = computed(() => {
    const movie = this.facade.movie();
    if (!movie?.poster_path) return 'assets/images/placeholder.jpg';
    
    if (movie.poster_path.includes('assets/') || movie.poster_path.startsWith('http')) {
      return movie.poster_path;
    }
    
    return `https://image.tmdb.org/t/p/w780${movie.poster_path}`;
  });

  // Automatically bound from route parameter :id
  @Input() set id(movieId: string) {
    if (movieId) {
      this.facade.loadMovie(movieId);
    }
  }

  toggleWatchlist(movie: Movie): void {
    if (this.watchlistService.isInWatchlist(movie.id)) {
      this.watchlistService.removeFromWatchlist(movie.id);
    } else {
      this.watchlistService.addToWatchlist(movie);
    }
  }

  retry(): void {
    const currentMovie = this.facade.movie();
    if (currentMovie) this.facade.loadMovie(currentMovie.id.toString());
  }
}