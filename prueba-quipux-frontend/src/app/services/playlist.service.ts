import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SongRequest {
  titulo: string; artista: string; album: string; anno: string; genero: string;
}
export interface CreatePlaylistRequest {
  nombre: string; descripcion: string; canciones: SongRequest[];
}
export interface SongResponse extends SongRequest { id: number; }
export interface PlaylistResponse {
  id: number; nombre: string; descripcion: string; canciones: SongResponse[];
}

@Injectable({ providedIn: 'root' })
export class PlaylistService {
  constructor(private http: HttpClient) {}

  create(body: CreatePlaylistRequest): Observable<PlaylistResponse> {
    return this.http.post<PlaylistResponse>('/lists', body);
  }
  findAll(): Observable<PlaylistResponse[]> {
    return this.http.get<PlaylistResponse[]>('/lists');
  }
  findByName(name: string): Observable<PlaylistResponse> {
    return this.http.get<PlaylistResponse>(`/lists/${encodeURIComponent(name)}`);
  }
  deleteByName(name: string): Observable<void> {
    return this.http.delete<void>(`/lists/${encodeURIComponent(name)}`);
  }
}
