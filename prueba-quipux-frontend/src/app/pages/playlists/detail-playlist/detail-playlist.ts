import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { PlaylistService } from '../../../services/playlist.service';
import { PlaylistResponse } from '../../../models/playlist';


@Component({
  standalone: true,
  selector: 'app-detail-playlist',
  imports: [CommonModule],
  template: `
  <h2>Detalle de lista</h2>
  <ng-container *ngIf="item; else notFound">
    <p><b>{{ item.nombre }}</b> — {{ item.descripcion }}</p>
    <table border="1" cellpadding="6">
      <tr><th>#</th><th>Título</th><th>Artista</th><th>Álbum</th><th>Año</th><th>Género</th></tr>
      <tr *ngFor="let s of item.canciones; let i = index">
        <td>{{ i + 1 }}</td><td>{{ s.titulo }}</td><td>{{ s.artista }}</td>
        <td>{{ s.album }}</td><td>{{ s.anno }}</td><td>{{ s.genero }}</td>
      </tr>
    </table>
  </ng-container>
  <ng-template #notFound><p>No encontrada.</p></ng-template>
  `,
})
export class DetailPlaylistComponent {
  item?: PlaylistResponse;

  constructor(private route: ActivatedRoute, private service: PlaylistService) {
    const name = this.route.snapshot.paramMap.get('name')!;
    service.findByName(name).subscribe({
      next: r => this.item = r,
      error: _ => this.item = undefined
    });
  }
}
