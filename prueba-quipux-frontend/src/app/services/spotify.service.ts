import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';

interface GenresResponse {
  generos?: string[];
  genres?: string[];
}

@Injectable({ providedIn: 'root' })
export class SpotifyService {
  private readonly baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  getGenres(): Observable<string[]> {
    return this.http
      .get<GenresResponse>(`${this.baseUrl}/genres`)
      .pipe(map(r => r.generos ?? r.genres ?? []));
  }
}
