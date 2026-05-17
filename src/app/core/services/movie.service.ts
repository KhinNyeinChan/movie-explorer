import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MovieResponse, MovieDetails } from '../../models/movie.model';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private readonly http = inject(HttpClient);

  searchMovies(query: string, year?: string, minRating?: number): Observable<MovieResponse> {
    let params = new HttpParams().set('with_text_query', query);
    
    if (year) {
      params = params.set('primary_release_year', year);
    }
    if (minRating) {
      params = params.set('vote_average.gte', minRating.toString());
    }

    return this.http.get<MovieResponse>('/discover/movie', { params });
  }

  getMovieDetails(id: string): Observable<MovieDetails> {
    return this.http.get<MovieDetails>(`/movie/${id}`, {
      params: new HttpParams().set('append_to_response', 'credits,recommendations')
    });
  }
}