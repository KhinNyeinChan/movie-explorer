import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { ConfigService } from '../services/config';

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  const configService = inject(ConfigService);

  // (Bypass Rule): if called Local Assets
  if (req.url.includes('/assets/')) {
    return next(req);
  }

  // 1. Check Mock Mode
  if (configService.isMockMode) {
    let mockUrl = '';

    if (req.url.includes('/discover/movie')) {
      mockUrl = '/assets/mock/search-movies.json';
    } else if (req.url.match(/\/movie\/\d+/)) {
      const movieId = req.url.split('/').pop();
      mockUrl = `/assets/mock/movie-${movieId}.json`;
    } else {
      mockUrl = req.url;
    }

    const mockReq = req.clone({
      url: mockUrl,
      method: 'GET'
    });
    return next(mockReq);
  }

  // 2. Real API Mode (MockMode is false)
  const isAbsoluteUrl = req.url.startsWith('http://') || req.url.startsWith('https://');
  const baseUrl = configService.apiUrl || 'https://api.themoviedb.org/3';
  const finalUrl = isAbsoluteUrl ? req.url : `${baseUrl}${req.url}`;

  const apiReq = req.clone({
    url: finalUrl,
    setParams: { api_key: configService.apiKey }
  });

  return next(apiReq).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = '';

      if (error.status === 429) {
        errorMessage = 'Too many requests. Please wait a moment before trying again!';
      } else if (error.status === 401) {
        errorMessage = 'Invalid API key or unauthorized access!';
      } else if (error.status === 404) {
        errorMessage = 'The requested movie or data was not found!';
      } else {
        errorMessage = 'An unexpected error occurred. Please try again!';
      }

      return throwError(() => new Error(errorMessage));
    })
  );
};