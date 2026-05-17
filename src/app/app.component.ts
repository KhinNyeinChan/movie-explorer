import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { WatchlistService } from './watchlist.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
})
export class AppComponent {
  title = 'MovieDB Explorer';
  // Injecting WatchlistService to access the dynamic badge count
  watchlistService = inject(WatchlistService);
}