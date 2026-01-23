import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SpotifyService } from '../../services/spotify.service';

@Component({
  selector: 'app-genres',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './genres.html',
  styleUrls: ['./genres.css'],
})
export class GenresComponent {
  genres: string[] = [];
  loading = false;
  error = '';

  constructor(private spotify: SpotifyService) {}

  loadGenres() {
    this.loading = true;
    this.error = '';
    this.spotify.getGenres().subscribe({
      next: r => { this.genres = r; this.loading = false; },
      error: () => { this.error = 'No se pudieron cargar los géneros'; this.loading = false; }
    });
  }
}

