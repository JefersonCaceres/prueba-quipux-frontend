import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

interface GenresResponse { generos?: string[]; genres?: string[]; }

@Injectable({ providedIn: 'root' })
export class SpotifyService {
  constructor(private http: HttpClient) {}

  getGenres(): Observable<string[]> {
    return this.http.get<GenresResponse>('/spotify/generos').pipe(
      map(r => r.generos ?? r.genres ?? [])
    );
  }
}
