import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ConfigService {
  private configData: any;

  loadConfig(): Promise<void> {
    // Directly set the localhost domain to avoid URL errors when running on SSR/Node.js
    const isBrowser = typeof window !== 'undefined';
    const baseUrl = isBrowser ? window.location.origin : 'http://localhost:4200';
    
    return fetch(`${baseUrl}/assets/config.json`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to load config: ${response.statusText}`);
        }
        return response.json();
      })
      .then((data) => {
        this.configData = data;
      })
      .catch((err) => {
        console.error('Error loading dynamic configuration:', err);
        // Fallback Configuration
        this.configData = {
          apiKey: '',
          mockMode: true,
          apiUrl: 'https://api.themoviedb.org/3'
        };
      });
  }

  get apiKey(): string {
    return this.configData?.apiKey || '';
  }

  get isMockMode(): boolean {
    return this.configData?.mockMode ?? true;
  }

  get apiUrl(): string {
    return this.configData?.apiUrl || 'https://api.themoviedb.org/3';
  }
}