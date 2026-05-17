import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WatchlistService } from '../../core/services/watchlist.service';
import { MovieCardComponent } from '../../shared/components/movie-card.component';

@Component({
  selector: 'app-watchlist',
  standalone: true,
  imports: [CommonModule, RouterLink, MovieCardComponent],
  templateUrl: './watchlist.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WatchlistComponent {
  /**
   * Injected WatchlistService to access the reactive watchlist state.
   * We expose it as public to access its signals directly in the template.
   */
  public readonly watchlistService = inject(WatchlistService);
}