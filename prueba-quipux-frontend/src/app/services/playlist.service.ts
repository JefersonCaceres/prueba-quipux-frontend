import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreatePlaylistRequest, PlaylistResponse } from '../models/playlist';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PlaylistService {
  private readonly baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  create(body: CreatePlaylistRequest): Observable<PlaylistResponse> {
    return this.http.post<PlaylistResponse>(`${this.baseUrl}/lists`, body);
  }

  findAll(): Observable<PlaylistResponse[]> {
    return this.http.get<PlaylistResponse[]>(`${this.baseUrl}/lists`);
  }

  findByName(name: string): Observable<PlaylistResponse> {
    return this.http.get<PlaylistResponse>(
      `${this.baseUrl}/lists/${encodeURIComponent(name)}`
    );
  }

  deleteByName(name: string): Observable<void> {
    return this.http.delete<void>(
      `${this.baseUrl}/lists/${encodeURIComponent(name)}`
    );
  }
}
