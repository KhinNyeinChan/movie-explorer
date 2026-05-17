import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../models/movie.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="group bg-slate-800 rounded-xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all duration-300 border border-slate-700 flex flex-col h-full">
      <div [routerLink]="['/movie', movie.id]" class="relative aspect-[2/3] overflow-hidden cursor-pointer">
        <img 
          [src]="posterUrl()" 
          [alt]="movie.title"
          class="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500">
        <div class="absolute top-2 right-2 bg-slate-900/90 backdrop-blur-sm text-amber-400 text-xs font-bold px-2 py-1 rounded-lg border border-slate-700">
          ⭐ {{ movie.vote_average | number:'1.1-1' }}
        </div>
      </div>
      <div class="p-4 flex flex-col flex-grow">
        <h3 class="font-bold text-slate-100 line-clamp-1 group-hover:text-indigo-400 transition-colors">{{ movie.title }}</h3>
        <p class="text-sm text-slate-400 mb-4">{{ movie.release_date | date:'yyyy' }}</p>
        
        <button 
          (click)="toggleWatchlist.emit()"
          [ngClass]="isWatchlisted ? 'bg-slate-700 text-slate-300 hover:bg-rose-900/30 hover:text-rose-400' : 'bg-indigo-600 text-white hover:bg-indigo-500'"
          class="mt-auto py-2 px-4 rounded-lg text-xs font-semibold transition-all duration-200">
          {{ isWatchlisted ? 'Remove from Watchlist' : 'Add to Watchlist' }}
        </button>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MovieCardComponent {
  @Input({ required: true }) movie!: Movie;
  @Input() isWatchlisted = false;
  @Output() toggleWatchlist = new EventEmitter<void>();

  posterUrl = computed(() => {
    if (!this.movie.poster_path) return 'assets/images/placeholder.jpg'; // fallback layout
    
    if (this.movie.poster_path.includes('assets/') || this.movie.poster_path.startsWith('http')) {
      return this.movie.poster_path;
    }
    
    return `https://image.tmdb.org/t/p/w342${this.movie.poster_path}`;
  });
}