import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PlaylistService } from '../../../services/playlist.service';
import { PlaylistResponse } from '../../../models/playlist';


@Component({
  standalone: true,
  selector: 'app-list-playlists',
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
  <h2>Playlists</h2>

  <div class="toolbar">
    <input [(ngModel)]="search" placeholder="Buscar por nombre">
    <button (click)="goDetail()">Ir</button>
    <button (click)="load()">Refrescar</button>
  </div>

  <ul>
    <li *ngFor="let p of data">
      <a [routerLink]="['/listas', p.nombre]">{{ p.nombre }}</a>
      <button (click)="del(p.nombre)">Eliminar</button>
    </li>
  </ul>
  `,
  styles:[`.toolbar{display:flex; gap:.5rem; margin:.5rem 0}`]
})
export class ListPlaylistsComponent {
  data: PlaylistResponse[] = [];
  search = '';

  constructor(private service: PlaylistService) { this.load(); }

  load(){ this.service.findAll().subscribe(r => this.data = r); }
  goDetail(){ if (this.search) location.assign(`/listas/${encodeURIComponent(this.search)}`); }

  del(name: string){
    if (!confirm(`¿Eliminar "${name}"?`)) return;
    this.service.deleteByName(name).subscribe(() => this.load());
  }
}
